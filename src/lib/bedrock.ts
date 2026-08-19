import { HttpRequest } from "@smithy/protocol-http";
import { SignatureV4 } from "@smithy/signature-v4";
import { Hash } from "@smithy/hash-node";
import type { SourceData } from "@smithy/types";

class Sha256 extends Hash {
  constructor(secret?: SourceData) {
    super("sha256", secret);
  }
}

// Grok の reasoning effort は bedrock-mantle エンドポイント(OpenAI互換 Responses API)
// 経由でのみ指定できる(bedrock-runtime の Converse API は非対応)。bedrock-mantle は
// In-Region が us-west-2 のみのため region は固定。
// 認証はコンソール限定の Bedrock API キーではなく、通常の IAM アクセスキーによる
// SigV4 署名で通ることを実機確認済み(署名対象サービス名は "bedrock")。
const REGION = "us-west-2";
const HOST = `bedrock-mantle.${REGION}.api.aws`;

export const GROK_MODEL_ID = "xai.grok-4.6";
export type ReasoningEffort = "low" | "medium" | "high" | "xhigh";

function getSigner(): SignatureV4 {
  const accessKeyId = process.env.BEDROCK_AWS_ACCESS_KEY_ID;
  const secretAccessKey = process.env.BEDROCK_AWS_SECRET_ACCESS_KEY;
  const sessionToken = process.env.BEDROCK_AWS_SESSION_TOKEN;
  if (!accessKeyId || !secretAccessKey) {
    throw new Error("BEDROCK_AWS_ACCESS_KEY_ID / BEDROCK_AWS_SECRET_ACCESS_KEY が未設定");
  }
  return new SignatureV4({
    credentials: { accessKeyId, secretAccessKey, sessionToken },
    region: REGION,
    service: "bedrock",
    sha256: Sha256,
  });
}

interface ResponsesApiMessageOutput {
  type: "message";
  content: { type: "output_text"; text: string }[];
}

interface ResponsesApiResult {
  output?: (ResponsesApiMessageOutput | { type: string })[];
  error?: { message: string };
}

export async function callGrok(
  instructions: string,
  input: string,
  effort: ReasoningEffort
): Promise<string> {
  const body = JSON.stringify({
    model: GROK_MODEL_ID,
    instructions,
    input,
    reasoning: { effort },
  });

  const request = new HttpRequest({
    method: "POST",
    protocol: "https:",
    hostname: HOST,
    path: "/openai/v1/responses",
    headers: {
      "content-type": "application/json",
      host: HOST,
    },
    body,
  });

  const signed = await getSigner().sign(request);

  const res = await fetch(`https://${HOST}/openai/v1/responses`, {
    method: "POST",
    headers: signed.headers,
    body,
  });

  const data = (await res.json()) as ResponsesApiResult;

  if (!res.ok) {
    throw new Error(data.error?.message ?? `Bedrock呼び出し失敗: ${res.status}`);
  }

  const message = data.output?.find(
    (item): item is ResponsesApiMessageOutput => item.type === "message"
  );
  const text = message?.content.find((c) => c.type === "output_text")?.text;

  if (!text) {
    throw new Error("Grokの応答からテキストを取得できなかった");
  }

  return text;
}
