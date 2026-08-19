import { NextRequest, NextResponse } from "next/server";
import { callGrok, type ReasoningEffort } from "@/lib/bedrock";
import { fetchRepoSources, GithubRepoError } from "@/lib/github";
import { buildRoastMessages } from "@/lib/prompt";
import { isLang, type Lang } from "@/lib/i18n";

const VALID_EFFORTS: ReasoningEffort[] = ["low", "medium", "high", "xhigh"];
const MAX_PASTE_CHARS = 40_000;

interface RoastRequestBody {
  mode: "paste" | "github";
  content?: string;
  repoUrl?: string;
  effort?: ReasoningEffort;
  lang?: Lang;
}

export async function POST(req: NextRequest) {
  let body: RoastRequestBody;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "INVALID_REQUEST" }, { status: 400 });
  }

  const effort: ReasoningEffort = VALID_EFFORTS.includes(
    body.effort as ReasoningEffort
  )
    ? (body.effort as ReasoningEffort)
    : "medium";
  const lang: Lang = isLang(body.lang) ? body.lang : "ja";

  try {
    let sources;
    if (body.mode === "github") {
      const repoUrl = body.repoUrl?.trim();
      if (!repoUrl) {
        return NextResponse.json({ error: "NO_REPO_URL" }, { status: 400 });
      }
      sources = await fetchRepoSources(repoUrl);
    } else if (body.mode === "paste") {
      const content = body.content?.trim();
      if (!content) {
        return NextResponse.json({ error: "NO_CODE" }, { status: 400 });
      }
      sources = [
        {
          label: "pasted code",
          content: content.slice(0, MAX_PASTE_CHARS),
        },
      ];
    } else {
      return NextResponse.json({ error: "INVALID_MODE" }, { status: 400 });
    }

    const { system, user } = buildRoastMessages(sources, effort, lang);
    const roast = await callGrok(system, user, effort);

    return NextResponse.json({
      roast,
      filesRoasted: sources.map((s) => s.label),
      effort,
    });
  } catch (err) {
    if (err instanceof GithubRepoError) {
      return NextResponse.json({ error: err.code }, { status: 400 });
    }
    console.error(err);
    return NextResponse.json({ error: "GROK_CALL_FAILED" }, { status: 502 });
  }
}
