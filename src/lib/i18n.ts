export type Lang =
  | "ja"
  | "en"
  | "zh"
  | "ko"
  | "es"
  | "fr"
  | "de"
  | "ru"
  | "pt"
  | "ar";

export const LANGS: { code: Lang; label: string }[] = [
  { code: "ja", label: "日本語" },
  { code: "en", label: "English" },
  { code: "zh", label: "中文" },
  { code: "ko", label: "한국어" },
  { code: "es", label: "Español" },
  { code: "fr", label: "Français" },
  { code: "de", label: "Deutsch" },
  { code: "ru", label: "Русский" },
  { code: "pt", label: "Português" },
  { code: "ar", label: "العربية" },
];

export const RTL_LANGS: ReadonlySet<Lang> = new Set(["ar"]);

interface EffortCopy {
  label: string;
  desc: string;
}

export interface Dict {
  tagline: string;
  tabPaste: string;
  tabGithub: string;
  pastePlaceholder: string;
  effortSectionLabel: string;
  effort: Record<"low" | "medium" | "high" | "xhigh", EffortCopy>;
  submitButton: string;
  loadingButton: string;
  filesRoastedLabel: string;
  errors: {
    NO_REPO_URL: string;
    NO_CODE: string;
    INVALID_MODE: string;
    INVALID_REQUEST: string;
    INVALID_GITHUB_URL: string;
    REPO_NOT_FOUND: string;
    RATE_LIMITED: string;
    GITHUB_API_ERROR: string;
    NO_SOURCE_FOUND: string;
    GROK_CALL_FAILED: string;
    GENERIC: string;
  };
}

export const DICTIONARIES: Record<Lang, Dict> = {
  ja: {
    tagline: "Amazon Bedrock上のGrok 4.6に、あなたのコードを容赦なく酷評してもらう",
    tabPaste: "コード貼り付け",
    tabGithub: "GitHubリポジトリ",
    pastePlaceholder: "酷評してほしいコードをここに貼り付け",
    effortSectionLabel: "毒舌レベル(reasoning effort)",
    effort: {
      low: { label: "LOW", desc: "生温い一言" },
      medium: { label: "MEDIUM", desc: "普通に辛口" },
      high: { label: "HIGH", desc: "本気で分析" },
      xhigh: { label: "XHIGH", desc: "極限の毒舌" },
    },
    submitButton: "🔥 Roastしてもらう",
    loadingButton: "Grokが考え中...",
    filesRoastedLabel: "酷評対象",
    errors: {
      NO_REPO_URL: "GitHubリポジトリのURLが必要",
      NO_CODE: "コードが貼られていない",
      INVALID_MODE: "modeが不正",
      INVALID_REQUEST: "リクエストの形式が不正",
      INVALID_GITHUB_URL: "GitHubリポジトリのURLを認識できなかった",
      REPO_NOT_FOUND: "リポジトリが見つからない(非公開か、URLが間違っている)",
      RATE_LIMITED: "GitHub APIのレート制限に達した。しばらく待って再試行してほしい",
      GITHUB_API_ERROR: "GitHub APIエラーが発生した",
      NO_SOURCE_FOUND: "酷評できそうなソースコードが見つからなかった",
      GROK_CALL_FAILED: "Grokの呼び出しに失敗した。しばらくして再試行してほしい",
      GENERIC: "エラーが発生した",
    },
  },
  en: {
    tagline: "Let Grok 4.6 on Amazon Bedrock roast your code without mercy",
    tabPaste: "Paste code",
    tabGithub: "GitHub repo",
    pastePlaceholder: "Paste the code you want roasted",
    effortSectionLabel: "Savagery level (reasoning effort)",
    effort: {
      low: { label: "LOW", desc: "A lukewarm remark" },
      medium: { label: "MEDIUM", desc: "Properly harsh" },
      high: { label: "HIGH", desc: "Deep, serious critique" },
      xhigh: { label: "XHIGH", desc: "Maximum savagery" },
    },
    submitButton: "🔥 Roast me",
    loadingButton: "Grok is thinking...",
    filesRoastedLabel: "Roasted",
    errors: {
      NO_REPO_URL: "A GitHub repository URL is required",
      NO_CODE: "No code was pasted",
      INVALID_MODE: "Invalid mode",
      INVALID_REQUEST: "Malformed request",
      INVALID_GITHUB_URL: "Couldn't recognize that as a GitHub repository URL",
      REPO_NOT_FOUND: "Repository not found (private, or the URL is wrong)",
      RATE_LIMITED: "Hit the GitHub API rate limit. Please wait and try again",
      GITHUB_API_ERROR: "A GitHub API error occurred",
      NO_SOURCE_FOUND: "Couldn't find any source code worth roasting",
      GROK_CALL_FAILED: "Failed to call Grok. Please try again shortly",
      GENERIC: "Something went wrong",
    },
  },
  zh: {
    tagline: "让Amazon Bedrock上的Grok 4.6毫不留情地吐槽你的代码",
    tabPaste: "粘贴代码",
    tabGithub: "GitHub仓库",
    pastePlaceholder: "把想被吐槽的代码贴在这里",
    effortSectionLabel: "毒舌等级(reasoning effort)",
    effort: {
      low: { label: "LOW", desc: "轻描淡写一句" },
      medium: { label: "MEDIUM", desc: "正常辛辣" },
      high: { label: "HIGH", desc: "认真深入分析" },
      xhigh: { label: "XHIGH", desc: "极限毒舌" },
    },
    submitButton: "🔥 开始吐槽",
    loadingButton: "Grok正在思考...",
    filesRoastedLabel: "吐槽对象",
    errors: {
      NO_REPO_URL: "需要提供GitHub仓库的URL",
      NO_CODE: "还没有粘贴代码",
      INVALID_MODE: "mode参数无效",
      INVALID_REQUEST: "请求格式不正确",
      INVALID_GITHUB_URL: "无法识别这是一个GitHub仓库URL",
      REPO_NOT_FOUND: "找不到该仓库(可能是私有仓库,或URL有误)",
      RATE_LIMITED: "已达到GitHub API的速率限制,请稍后再试",
      GITHUB_API_ERROR: "GitHub API发生错误",
      NO_SOURCE_FOUND: "没有找到值得吐槽的源代码",
      GROK_CALL_FAILED: "调用Grok失败,请稍后重试",
      GENERIC: "发生了错误",
    },
  },
  ko: {
    tagline: "Amazon Bedrock의 Grok 4.6에게 당신의 코드를 가차 없이 혹평받으세요",
    tabPaste: "코드 붙여넣기",
    tabGithub: "GitHub 저장소",
    pastePlaceholder: "혹평받고 싶은 코드를 여기에 붙여넣으세요",
    effortSectionLabel: "독설 레벨(reasoning effort)",
    effort: {
      low: { label: "LOW", desc: "미지근한 한마디" },
      medium: { label: "MEDIUM", desc: "적당히 매콤하게" },
      high: { label: "HIGH", desc: "진지하게 분석" },
      xhigh: { label: "XHIGH", desc: "극한의 독설" },
    },
    submitButton: "🔥 혹평받기",
    loadingButton: "Grok가 생각 중...",
    filesRoastedLabel: "혹평 대상",
    errors: {
      NO_REPO_URL: "GitHub 저장소 URL이 필요합니다",
      NO_CODE: "코드가 붙여넣어지지 않았습니다",
      INVALID_MODE: "mode 값이 올바르지 않습니다",
      INVALID_REQUEST: "요청 형식이 올바르지 않습니다",
      INVALID_GITHUB_URL: "GitHub 저장소 URL로 인식할 수 없습니다",
      REPO_NOT_FOUND: "저장소를 찾을 수 없습니다(비공개이거나 URL이 잘못됨)",
      RATE_LIMITED: "GitHub API 요청 한도에 도달했습니다. 잠시 후 다시 시도하세요",
      GITHUB_API_ERROR: "GitHub API 오류가 발생했습니다",
      NO_SOURCE_FOUND: "혹평할 만한 소스 코드를 찾지 못했습니다",
      GROK_CALL_FAILED: "Grok 호출에 실패했습니다. 잠시 후 다시 시도하세요",
      GENERIC: "오류가 발생했습니다",
    },
  },
  es: {
    tagline: "Deja que Grok 4.6 en Amazon Bedrock destroce tu código sin piedad",
    tabPaste: "Pegar código",
    tabGithub: "Repositorio de GitHub",
    pastePlaceholder: "Pega aquí el código que quieres que critiquen",
    effortSectionLabel: "Nivel de mordacidad (reasoning effort)",
    effort: {
      low: { label: "LOW", desc: "Un comentario tibio" },
      medium: { label: "MEDIUM", desc: "Bien ácido" },
      high: { label: "HIGH", desc: "Análisis a fondo" },
      xhigh: { label: "XHIGH", desc: "Mordacidad máxima" },
    },
    submitButton: "🔥 Critícame",
    loadingButton: "Grok está pensando...",
    filesRoastedLabel: "Criticado",
    errors: {
      NO_REPO_URL: "Se necesita la URL de un repositorio de GitHub",
      NO_CODE: "No se pegó ningún código",
      INVALID_MODE: "El modo no es válido",
      INVALID_REQUEST: "La solicitud tiene un formato incorrecto",
      INVALID_GITHUB_URL: "No se reconoció como una URL de repositorio de GitHub",
      REPO_NOT_FOUND: "Repositorio no encontrado (privado o URL incorrecta)",
      RATE_LIMITED: "Se alcanzó el límite de la API de GitHub. Inténtalo de nuevo más tarde",
      GITHUB_API_ERROR: "Ocurrió un error en la API de GitHub",
      NO_SOURCE_FOUND: "No se encontró código fuente digno de crítica",
      GROK_CALL_FAILED: "Falló la llamada a Grok. Inténtalo de nuevo en breve",
      GENERIC: "Ocurrió un error",
    },
  },
  fr: {
    tagline: "Laissez Grok 4.6 sur Amazon Bedrock démolir votre code sans pitié",
    tabPaste: "Coller du code",
    tabGithub: "Dépôt GitHub",
    pastePlaceholder: "Collez ici le code à démolir",
    effortSectionLabel: "Niveau de méchanceté (reasoning effort)",
    effort: {
      low: { label: "LOW", desc: "Une remarque tiède" },
      medium: { label: "MEDIUM", desc: "Bien mordant" },
      high: { label: "HIGH", desc: "Analyse poussée" },
      xhigh: { label: "XHIGH", desc: "Méchanceté maximale" },
    },
    submitButton: "🔥 Démolis-moi",
    loadingButton: "Grok réfléchit...",
    filesRoastedLabel: "Démoli",
    errors: {
      NO_REPO_URL: "L'URL d'un dépôt GitHub est requise",
      NO_CODE: "Aucun code n'a été collé",
      INVALID_MODE: "Mode invalide",
      INVALID_REQUEST: "Requête mal formée",
      INVALID_GITHUB_URL: "Impossible de reconnaître une URL de dépôt GitHub",
      REPO_NOT_FOUND: "Dépôt introuvable (privé ou URL incorrecte)",
      RATE_LIMITED: "Limite de l'API GitHub atteinte. Réessayez plus tard",
      GITHUB_API_ERROR: "Une erreur de l'API GitHub s'est produite",
      NO_SOURCE_FOUND: "Aucun code source digne d'être démoli n'a été trouvé",
      GROK_CALL_FAILED: "Échec de l'appel à Grok. Réessayez dans un instant",
      GENERIC: "Une erreur s'est produite",
    },
  },
  de: {
    tagline: "Lass Grok 4.6 auf Amazon Bedrock deinen Code gnadenlos zerreißen",
    tabPaste: "Code einfügen",
    tabGithub: "GitHub-Repository",
    pastePlaceholder: "Füge hier den Code ein, der zerrissen werden soll",
    effortSectionLabel: "Boshaftigkeitsstufe (reasoning effort)",
    effort: {
      low: { label: "LOW", desc: "Eine lasche Bemerkung" },
      medium: { label: "MEDIUM", desc: "Ordentlich scharf" },
      high: { label: "HIGH", desc: "Gründliche Analyse" },
      xhigh: { label: "XHIGH", desc: "Maximale Bosheit" },
    },
    submitButton: "🔥 Zerreiß mich",
    loadingButton: "Grok denkt nach...",
    filesRoastedLabel: "Zerrissen",
    errors: {
      NO_REPO_URL: "Eine GitHub-Repository-URL wird benötigt",
      NO_CODE: "Es wurde kein Code eingefügt",
      INVALID_MODE: "Ungültiger Modus",
      INVALID_REQUEST: "Fehlerhafte Anfrage",
      INVALID_GITHUB_URL: "Das wurde nicht als GitHub-Repository-URL erkannt",
      REPO_NOT_FOUND: "Repository nicht gefunden (privat oder falsche URL)",
      RATE_LIMITED: "GitHub-API-Limit erreicht. Bitte später erneut versuchen",
      GITHUB_API_ERROR: "Ein GitHub-API-Fehler ist aufgetreten",
      NO_SOURCE_FOUND: "Kein zerreißenswerter Quellcode gefunden",
      GROK_CALL_FAILED: "Aufruf von Grok fehlgeschlagen. Bitte gleich erneut versuchen",
      GENERIC: "Ein Fehler ist aufgetreten",
    },
  },
  ru: {
    tagline: "Пусть Grok 4.6 в Amazon Bedrock безжалостно разнесёт ваш код",
    tabPaste: "Вставить код",
    tabGithub: "Репозиторий GitHub",
    pastePlaceholder: "Вставьте сюда код, который нужно разнести",
    effortSectionLabel: "Уровень язвительности (reasoning effort)",
    effort: {
      low: { label: "LOW", desc: "Вялое замечание" },
      medium: { label: "MEDIUM", desc: "Как следует едко" },
      high: { label: "HIGH", desc: "Серьёзный разбор" },
      xhigh: { label: "XHIGH", desc: "Максимальная едкость" },
    },
    submitButton: "🔥 Разнеси меня",
    loadingButton: "Grok думает...",
    filesRoastedLabel: "Разнесено",
    errors: {
      NO_REPO_URL: "Нужен URL репозитория GitHub",
      NO_CODE: "Код не вставлен",
      INVALID_MODE: "Некорректный режим",
      INVALID_REQUEST: "Некорректный формат запроса",
      INVALID_GITHUB_URL: "Не удалось распознать URL репозитория GitHub",
      REPO_NOT_FOUND: "Репозиторий не найден (приватный или неверный URL)",
      RATE_LIMITED: "Достигнут лимит GitHub API. Попробуйте позже",
      GITHUB_API_ERROR: "Произошла ошибка GitHub API",
      NO_SOURCE_FOUND: "Не найдено исходного кода, достойного разноса",
      GROK_CALL_FAILED: "Не удалось вызвать Grok. Попробуйте ещё раз чуть позже",
      GENERIC: "Произошла ошибка",
    },
  },
  pt: {
    tagline: "Deixe o Grok 4.6 no Amazon Bedrock destruir seu código sem piedade",
    tabPaste: "Colar código",
    tabGithub: "Repositório do GitHub",
    pastePlaceholder: "Cole aqui o código que quer ver destruído",
    effortSectionLabel: "Nível de veneno (reasoning effort)",
    effort: {
      low: { label: "LOW", desc: "Um comentário morno" },
      medium: { label: "MEDIUM", desc: "Bem ácido" },
      high: { label: "HIGH", desc: "Análise a fundo" },
      xhigh: { label: "XHIGH", desc: "Veneno máximo" },
    },
    submitButton: "🔥 Me destrua",
    loadingButton: "Grok está pensando...",
    filesRoastedLabel: "Destruído",
    errors: {
      NO_REPO_URL: "É necessária a URL de um repositório do GitHub",
      NO_CODE: "Nenhum código foi colado",
      INVALID_MODE: "Modo inválido",
      INVALID_REQUEST: "Requisição malformada",
      INVALID_GITHUB_URL: "Não foi possível reconhecer como uma URL de repositório do GitHub",
      REPO_NOT_FOUND: "Repositório não encontrado (privado ou URL incorreta)",
      RATE_LIMITED: "Limite da API do GitHub atingido. Tente novamente mais tarde",
      GITHUB_API_ERROR: "Ocorreu um erro na API do GitHub",
      NO_SOURCE_FOUND: "Nenhum código-fonte digno de crítica foi encontrado",
      GROK_CALL_FAILED: "Falha ao chamar o Grok. Tente novamente em instantes",
      GENERIC: "Ocorreu um erro",
    },
  },
  ar: {
    tagline: "دع Grok 4.6 على Amazon Bedrock يسخر من كودك دون رحمة",
    tabPaste: "لصق الكود",
    tabGithub: "مستودع GitHub",
    pastePlaceholder: "الصق هنا الكود الذي تريد السخرية منه",
    effortSectionLabel: "مستوى السخرية (reasoning effort)",
    effort: {
      low: { label: "LOW", desc: "ملاحظة فاترة" },
      medium: { label: "MEDIUM", desc: "لاذعة بشكل معتدل" },
      high: { label: "HIGH", desc: "تحليل جاد ومتعمق" },
      xhigh: { label: "XHIGH", desc: "أقصى درجات السخرية" },
    },
    submitButton: "🔥 اسخر مني",
    loadingButton: "Grok يفكّر...",
    filesRoastedLabel: "تمت السخرية منه",
    errors: {
      NO_REPO_URL: "مطلوب رابط مستودع GitHub",
      NO_CODE: "لم يتم لصق أي كود",
      INVALID_MODE: "الوضع غير صالح",
      INVALID_REQUEST: "صيغة الطلب غير صحيحة",
      INVALID_GITHUB_URL: "تعذّر التعرّف على هذا كرابط مستودع GitHub",
      REPO_NOT_FOUND: "المستودع غير موجود (خاص أو الرابط غير صحيح)",
      RATE_LIMITED: "تم بلوغ حد معدل طلبات GitHub API. حاول مرة أخرى لاحقًا",
      GITHUB_API_ERROR: "حدث خطأ في GitHub API",
      NO_SOURCE_FOUND: "لم يتم العثور على كود مصدري يستحق السخرية",
      GROK_CALL_FAILED: "فشل استدعاء Grok. حاول مرة أخرى بعد قليل",
      GENERIC: "حدث خطأ ما",
    },
  },
};

export const LANG_NAME_FOR_PROMPT: Record<Lang, string> = {
  ja: "Japanese",
  en: "English",
  zh: "Simplified Chinese",
  ko: "Korean",
  es: "Spanish",
  fr: "French",
  de: "German",
  ru: "Russian",
  pt: "Portuguese",
  ar: "Arabic",
};

export function isLang(value: unknown): value is Lang {
  return typeof value === "string" && LANGS.some((l) => l.code === value);
}
