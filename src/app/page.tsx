"use client";

import { useEffect, useState } from "react";
import { DICTIONARIES, LANGS, RTL_LANGS, type Lang } from "@/lib/i18n";

type Mode = "paste" | "github";
type Effort = "low" | "medium" | "high" | "xhigh";

const STORAGE_KEY = "grok-roast-lang";

function detectInitialLang(): Lang {
  if (typeof window === "undefined") return "ja";
  const saved = window.localStorage.getItem(STORAGE_KEY);
  if (saved && LANGS.some((l) => l.code === saved)) return saved as Lang;
  const nav = window.navigator.language.slice(0, 2).toLowerCase();
  const matched = LANGS.find((l) => l.code === nav);
  return matched ? (matched.code as Lang) : "ja";
}

export default function Home() {
  const [lang, setLang] = useState<Lang>("ja");
  const [mode, setMode] = useState<Mode>("paste");
  const [code, setCode] = useState("");
  const [repoUrl, setRepoUrl] = useState("");
  const [effort, setEffort] = useState<Effort>("medium");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<{
    roast: string;
    filesRoasted: string[];
  } | null>(null);

  useEffect(() => {
    setLang(detectInitialLang());
  }, []);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, lang);
    document.documentElement.lang = lang;
    document.documentElement.dir = RTL_LANGS.has(lang) ? "rtl" : "ltr";
  }, [lang]);

  const t = DICTIONARIES[lang];

  async function handleRoast() {
    setLoading(true);
    setError(null);
    setResult(null);
    try {
      const res = await fetch("/api/roast", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(
          mode === "paste"
            ? { mode, content: code, effort, lang }
            : { mode, repoUrl, effort, lang }
        ),
      });
      const data = await res.json();
      if (!res.ok) {
        const key = data.error as keyof typeof t.errors | undefined;
        setError((key && t.errors[key]) ?? t.errors.GENERIC);
        return;
      }
      setResult(data);
    } catch {
      setError(t.errors.GENERIC);
    } finally {
      setLoading(false);
    }
  }

  const canSubmit =
    !loading && (mode === "paste" ? code.trim().length > 0 : repoUrl.trim().length > 0);

  return (
    <main className="flex-1 flex flex-col items-center px-4 py-12 gap-8 max-w-3xl mx-auto w-full">
      <div className="w-full flex justify-end">
        <select
          value={lang}
          onChange={(e) => setLang(e.target.value as Lang)}
          className="rounded-lg bg-zinc-900 border border-zinc-800 px-3 py-1.5 text-sm"
        >
          {LANGS.map((l) => (
            <option key={l.code} value={l.code}>
              {l.label}
            </option>
          ))}
        </select>
      </div>

      <div className="text-center space-y-2">
        <h1 className="text-4xl font-bold tracking-tight">🔥 Grok Roast</h1>
        <p className="text-zinc-400 text-sm">{t.tagline}</p>
      </div>

      <div className="w-full flex rounded-lg overflow-hidden border border-zinc-800">
        <button
          className={`flex-1 py-2 text-sm font-medium transition ${
            mode === "paste" ? "bg-orange-600 text-white" : "bg-zinc-900 text-zinc-400"
          }`}
          onClick={() => setMode("paste")}
        >
          {t.tabPaste}
        </button>
        <button
          className={`flex-1 py-2 text-sm font-medium transition ${
            mode === "github" ? "bg-orange-600 text-white" : "bg-zinc-900 text-zinc-400"
          }`}
          onClick={() => setMode("github")}
        >
          {t.tabGithub}
        </button>
      </div>

      {mode === "paste" ? (
        <textarea
          className="w-full h-56 rounded-lg bg-zinc-900 border border-zinc-800 p-3 text-sm font-mono focus:outline-none focus:border-orange-600"
          placeholder={t.pastePlaceholder}
          value={code}
          onChange={(e) => setCode(e.target.value)}
        />
      ) : (
        <input
          className="w-full rounded-lg bg-zinc-900 border border-zinc-800 p-3 text-sm font-mono focus:outline-none focus:border-orange-600"
          placeholder="https://github.com/owner/repo"
          value={repoUrl}
          onChange={(e) => setRepoUrl(e.target.value)}
        />
      )}

      <div className="w-full space-y-2">
        <p className="text-sm text-zinc-400">{t.effortSectionLabel}</p>
        <div className="grid grid-cols-4 gap-2">
          {(Object.keys(t.effort) as Effort[]).map((e) => (
            <button
              key={e}
              onClick={() => setEffort(e)}
              className={`rounded-lg border py-2 text-xs transition ${
                effort === e
                  ? "border-orange-600 bg-orange-600/20 text-orange-400"
                  : "border-zinc-800 text-zinc-500"
              }`}
            >
              <div className="font-mono uppercase">{t.effort[e].label}</div>
              <div>{t.effort[e].desc}</div>
            </button>
          ))}
        </div>
      </div>

      <button
        onClick={handleRoast}
        disabled={!canSubmit}
        className="w-full rounded-lg bg-orange-600 hover:bg-orange-500 disabled:bg-zinc-800 disabled:text-zinc-500 text-white font-bold py-3 transition"
      >
        {loading ? t.loadingButton : t.submitButton}
      </button>

      {error && (
        <p className="w-full text-sm text-red-400 border border-red-900 bg-red-950/40 rounded-lg p-3">
          {error}
        </p>
      )}

      {result && (
        <div className="w-full space-y-3">
          {result.filesRoasted.length > 0 && (
            <p className="text-xs text-zinc-500">
              {t.filesRoastedLabel}: {result.filesRoasted.join(", ")}
            </p>
          )}
          <div className="whitespace-pre-wrap rounded-lg border border-orange-900/50 bg-zinc-900 p-5 text-sm leading-relaxed">
            {result.roast}
          </div>
        </div>
      )}
    </main>
  );
}
