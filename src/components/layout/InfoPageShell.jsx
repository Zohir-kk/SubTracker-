import { ArrowLeft } from "lucide-react";
import { useLanguage } from "../../providers/LanguageProvider";
import { AppFooter } from "./AppFooter";

const LANG_OPTIONS = [
  { code: "en", label: "EN" },
  { code: "fr", label: "FR" },
  { code: "ar", label: "العربية" },
];

/**
 * InfoPageShell provides the shared header, standalone language switcher,
 * RTL handling, and card frame for public and in-app informational pages.
 */
export function InfoPageShell({
  onBack,
  onNavigate,
  embedded = false,
  badge,
  badgeIcon: BadgeIcon,
  title,
  subtitle,
  children,
}) {
  const { t, language, setLanguage } = useLanguage();

  const handleBack = () => {
    if (onBack) {
      onBack();
    } else {
      window.location.href = "/";
    }
  };

  return (
    <div
      className={
        embedded
          ? "p-3 md:p-6 overflow-y-auto"
          : "min-h-screen bg-bg text-text dashboard-bg py-8 px-4 sm:px-6"
      }
    >
      <main className="max-w-3xl mx-auto">
        <div className="flex items-center justify-between gap-4 mb-6">
          <button
            type="button"
            onClick={handleBack}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-bg-2 border border-border-2 text-xs font-semibold uppercase tracking-[0.06em] text-text-muted hover:text-gold hover:border-border transition-colors cursor-pointer"
          >
            <ArrowLeft size={15} className="rtl:rotate-180" />
            <span>{t("privacy.back")}</span>
          </button>

          {!embedded && (
            <div className="flex items-center gap-3">
              <div className="inline-flex items-center rounded-xl bg-bg-2 border border-border-2 p-1 gap-1">
                {LANG_OPTIONS.map((opt) => (
                  <button
                    key={opt.code}
                    type="button"
                    onClick={() => setLanguage(opt.code)}
                    className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                      language === opt.code
                        ? "bg-gold-dim text-gold border border-border"
                        : "text-text-faint hover:text-text border border-transparent"
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={handleBack}
                className="hidden sm:flex items-center gap-2 bg-transparent border-none p-0 cursor-pointer hover:opacity-85 transition-opacity"
                aria-label="SubDz"
              >
                <svg width="24" height="24" viewBox="0 0 28 28" className="shrink-0" aria-hidden="true">
                  <polygon points="14,1 27,14 14,27 1,14" fill="var(--gold)" />
                  <text
                    x="14"
                    y="19"
                    textAnchor="middle"
                    fontFamily="Georgia, serif"
                    fontSize="11"
                    fontWeight="700"
                    fill="#080c14"
                  >
                    S
                  </text>
                </svg>
                <span className="font-sans text-lg font-bold tracking-tight text-text">SubDz</span>
              </button>
            </div>
          )}
        </div>

        <article
          dir={language === "ar" ? "rtl" : "ltr"}
          lang={language}
          className="bg-bg-2 border border-border-2 rounded-2xl p-6 sm:p-10 shadow-card space-y-8 text-start"
        >
          <header className="border-b border-border-2 pb-6 space-y-3">
            {badge && (
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold-dim border border-border text-gold text-xs font-semibold tracking-[0.06em] uppercase">
                {BadgeIcon && <BadgeIcon size={14} />}
                <span>{badge}</span>
              </div>
            )}
            <h1 className="font-sans text-2xl sm:text-3xl font-bold tracking-tight text-text text-balance">
              {title}
            </h1>
            {subtitle && (
              <div className="font-sans text-sm sm:text-[0.9375rem] text-text-muted leading-relaxed">
                {subtitle}
              </div>
            )}
          </header>

          {children}
        </article>

        {!embedded && (
          <AppFooter
            onNavigate={onNavigate}
            className="mt-8 px-0 border-border-2/60"
          />
        )}
      </main>
    </div>
  );
}
