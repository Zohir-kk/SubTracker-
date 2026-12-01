import { HelpCircle, ChevronDown, MessageSquare } from "lucide-react";
import { useLanguage } from "../providers/LanguageProvider";
import { InfoPageShell } from "../components/layout/InfoPageShell";

const FAQ_KEYS = ["rates", "export", "reminders", "security", "budget", "ai"];

/**
 * FaqPage answers common questions for Algerian and international SubDz users.
 */
export function FaqPage({ onBack, onNavigate, embedded = false }) {
  const { t } = useLanguage();

  return (
    <InfoPageShell
      onBack={onBack}
      onNavigate={onNavigate}
      embedded={embedded}
      badge={t("faq.badge")}
      badgeIcon={HelpCircle}
      title={t("faq.title")}
      subtitle={t("faq.subtitle")}
    >
      <div className="space-y-3">
        {FAQ_KEYS.map((key, idx) => (
          <details
            key={key}
            open={idx === 0}
            className="group bg-bg-3/60 border border-border-2 rounded-xl open:border-border transition-colors"
          >
            <summary className="flex items-center justify-between gap-4 px-5 py-4 cursor-pointer list-none font-sans text-sm sm:text-[0.9375rem] font-semibold text-text select-none">
              <span>{t(`faq.q.${key}`)}</span>
              <ChevronDown
                size={18}
                className="text-text-faint shrink-0 transition-transform duration-200 group-open:rotate-180 group-open:text-gold"
              />
            </summary>
            <div className="px-5 pb-4 pt-1 text-sm text-text-muted leading-relaxed border-t border-border-2/60">
              {t(`faq.a.${key}`)}
            </div>
          </details>
        ))}
      </div>

      <div className="bg-bg-3 border border-border-2 rounded-xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="font-sans text-sm font-semibold text-text">
            {t("faq.cta.title")}
          </div>
          <p className="font-sans text-xs text-text-muted leading-relaxed">
            {t("faq.cta.desc")}
          </p>
        </div>
        <button
          type="button"
          onClick={() => (onNavigate ? onNavigate("contact") : (window.location.href = "/contact"))}
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-gold text-[#020d0d] font-sans text-xs font-semibold uppercase tracking-[0.06em] hover:opacity-90 transition-opacity cursor-pointer shrink-0"
        >
          <MessageSquare size={15} />
          <span>{t("faq.cta.btn")}</span>
        </button>
      </div>
    </InfoPageShell>
  );
}
