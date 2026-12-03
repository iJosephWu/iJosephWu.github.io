import { ArrowUp } from "lucide-react";
import { useLanguage } from "../i18n/context";

export function BackToTop() {
  const { t } = useLanguage();
  const scrollTop = () => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
  };

  return (
    <button
      type="button"
      aria-label={t.ui.backToTop}
      onClick={scrollTop}
      className="fixed right-5 bottom-5 z-40 grid size-12 cursor-pointer place-items-center rounded-full border border-line bg-card text-ink shadow-lg hover:border-accent hover:text-accent"
    >
      <ArrowUp size={20} strokeWidth={2.25} />
    </button>
  );
}
