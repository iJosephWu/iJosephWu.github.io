import { useLanguage } from "../i18n/context";

export function LanguageToggle() {
  const { lang, setLang, t } = useLanguage();
  const next = lang === "en" ? "zh" : "en";

  return (
    <button
      type="button"
      onClick={() => setLang(next)}
      aria-label={t.ui.switchLanguage}
      title={t.ui.switchLanguage}
      className="inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-full border border-line bg-card px-3 text-xs font-medium hover:border-accent"
    >
      {/* Narrow screens show only the language you can switch to. */}
      <span lang={next === "zh" ? "zh-CN" : "en"} className="text-ink sm:hidden">
        {next === "zh" ? "中文" : "EN"}
      </span>
      <span
        lang="en"
        className={`hidden sm:inline ${lang === "en" ? "text-accent" : "text-muted"}`}
      >
        EN
      </span>
      <span className="hidden text-line sm:inline" aria-hidden="true">
        |
      </span>
      <span
        lang="zh-CN"
        className={`hidden sm:inline ${lang === "zh" ? "text-accent" : "text-muted"}`}
      >
        中文
      </span>
    </button>
  );
}
