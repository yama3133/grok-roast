const MAX_TOTAL_CHARS = 70_000;
const MAX_FILE_CHARS = 12_000;
const MAX_FILES = 15;

const EXCLUDE_DIR_SEGMENTS = [
  "node_modules/",
  ".git/",
  "dist/",
  "build/",
  ".next/",
  "vendor/",
  "target/",
  "coverage/",
];

const EXCLUDE_EXACT_NAMES = new Set([
  "package-lock.json",
  "yarn.lock",
  "pnpm-lock.yaml",
  "Cargo.lock",
  "poetry.lock",
  "composer.lock",
]);

const SOURCE_EXTENSIONS = new Set([
  ".ts", ".tsx", ".js", ".jsx", ".mjs", ".py", ".go", ".rs", ".java",
  ".rb", ".php", ".c", ".cpp", ".h", ".hpp", ".cs", ".swift", ".kt",
  ".scala", ".sh", ".sql",
]);

export type GithubErrorCode =
  | "INVALID_GITHUB_URL"
  | "REPO_NOT_FOUND"
  | "RATE_LIMITED"
  | "GITHUB_API_ERROR"
  | "NO_SOURCE_FOUND";

export class GithubRepoError extends Error {
  code: GithubErrorCode;
  constructor(code: GithubErrorCode) {
    super(code);
    this.code = code;
  }
}

export interface RoastSource {
  label: string;
  content: string;
}

interface GithubTreeEntry {
  path: string;
  type: "blob" | "tree";
  size?: number;
}

export function parseGithubUrl(url: string): { owner: string; repo: string } {
  const match = url
    .trim()
    .match(/github\.com\/([^/\s]+)\/([^/\s#?]+)/);
  if (!match) {
    throw new GithubRepoError("INVALID_GITHUB_URL");
  }
  return { owner: match[1], repo: match[2].replace(/\.git$/, "") };
}

async function githubApiFetch(path: string): Promise<Response> {
  const res = await fetch(`https://api.github.com${path}`, {
    headers: {
      Accept: "application/vnd.github+json",
      "User-Agent": "grok-roast-app",
    },
  });
  if (!res.ok) {
    if (res.status === 404) {
      throw new GithubRepoError("REPO_NOT_FOUND");
    }
    if (res.status === 403) {
      throw new GithubRepoError("RATE_LIMITED");
    }
    throw new GithubRepoError("GITHUB_API_ERROR");
  }
  return res;
}

function isExcluded(path: string): boolean {
  const name = path.split("/").pop() ?? path;
  if (EXCLUDE_EXACT_NAMES.has(name)) return true;
  return EXCLUDE_DIR_SEGMENTS.some((seg) => path.includes(seg));
}

function extensionOf(path: string): string {
  const idx = path.lastIndexOf(".");
  return idx === -1 ? "" : path.slice(idx);
}

export async function fetchRepoSources(repoUrl: string): Promise<RoastSource[]> {
  const { owner, repo } = parseGithubUrl(repoUrl);

  const repoInfoRes = await githubApiFetch(`/repos/${owner}/${repo}`);
  const repoInfo = (await repoInfoRes.json()) as { default_branch: string };
  const branch = repoInfo.default_branch;

  const treeRes = await githubApiFetch(
    `/repos/${owner}/${repo}/git/trees/${branch}?recursive=1`
  );
  const treeData = (await treeRes.json()) as { tree: GithubTreeEntry[]; truncated?: boolean };

  const blobs = treeData.tree.filter(
    (e) => e.type === "blob" && !isExcluded(e.path)
  );

  const readme = blobs.find((e) => /^readme\.md$/i.test(e.path.split("/").pop() ?? ""));
  const sourceFiles = blobs
    .filter((e) => SOURCE_EXTENSIONS.has(extensionOf(e.path)))
    .sort((a, b) => (b.size ?? 0) - (a.size ?? 0));

  const candidates: GithubTreeEntry[] = [];
  if (readme) candidates.push(readme);
  for (const f of sourceFiles) {
    if (candidates.length >= MAX_FILES) break;
    candidates.push(f);
  }

  if (candidates.length === 0) {
    throw new GithubRepoError("NO_SOURCE_FOUND");
  }

  const sources: RoastSource[] = [];
  let totalChars = 0;

  for (const entry of candidates) {
    if (totalChars >= MAX_TOTAL_CHARS) break;
    const rawUrl = `https://raw.githubusercontent.com/${owner}/${repo}/${branch}/${entry.path}`;
    const res = await fetch(rawUrl);
    if (!res.ok) continue;
    let text = await res.text();
    if (text.length > MAX_FILE_CHARS) {
      text = text.slice(0, MAX_FILE_CHARS) + "\n... (以降省略)";
    }
    const remaining = MAX_TOTAL_CHARS - totalChars;
    if (text.length > remaining) {
      text = text.slice(0, remaining) + "\n... (文字数上限のため省略)";
    }
    sources.push({ label: entry.path, content: text });
    totalChars += text.length;
  }

  return sources;
}
