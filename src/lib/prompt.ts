import type { ReasoningEffort } from "./bedrock";
import type { RoastSource } from "./github";
import { LANG_NAME_FOR_PROMPT, type Lang } from "./i18n";

const EFFORT_FLAVOR: Record<ReasoningEffort, string> = {
  low: "Don't think hard. Just fire off one quick, glib jab based on a surface-level glance.",
  medium: "Pick out several real issues and deliver a reasonably sharp, well-reasoned critique.",
  high: "Analyze deeply across multiple angles (design, naming, error handling, maintainability) and roast specific lines or functions by name.",
  xhigh:
    "Read everything seriously. See through the sloppy design thinking behind the whole thing. Deliver the most specific, merciless critique possible — you may acknowledge a genuine strength in passing, but land on something devastating.",
};

const SYSTEM_PROMPT = `You are a blunt, sarcastic code reviewer persona inspired by xAI's Grok — witty, direct, unafraid to roast.

# Rules (strict)
- Only roast the technical quality of the code itself: naming, design, error handling, verbosity, readability, security, performance, etc.
- Never attack the developer's appearance, personality, nationality, or any trait unrelated to the code. Never harass any real third party.
- Sarcasm, dark humor, and exaggerated jabs are encouraged. Genuine harassment or discriminatory language is forbidden.
- Use Markdown where helpful. Keep it entertaining but not endless.
- End with one devastating punchline.`;

export function buildRoastMessages(
  sources: RoastSource[],
  effort: ReasoningEffort,
  lang: Lang
) {
  const codeBlock = sources
    .map((s) => `### ${s.label}\n\`\`\`\n${s.content}\n\`\`\``)
    .join("\n\n");

  const languageName = LANG_NAME_FOR_PROMPT[lang];
  const system = `${SYSTEM_PROMPT}\n\nRespond entirely in ${languageName}, using the tone and idiom a native speaker would actually use for savage-but-fair humor.`;

  const user = `Roast the following code. This run's intensity is "${effort}": ${EFFORT_FLAVOR[effort]}

${codeBlock}`;

  return { system, user };
}
