import { ShieldCheck, Mail } from "lucide-react";
import { useLanguage } from "../providers/LanguageProvider";
import { InfoPageShell } from "../components/layout/InfoPageShell";

/**
 * PrivacyPolicy renders the public and in-app SubDz Privacy Policy page.
 */
export function PrivacyPolicy({ onBack, onNavigate, embedded = false }) {
  const { t } = useLanguage();

  return (
    <InfoPageShell
      onBack={onBack}
      onNavigate={onNavigate}
      embedded={embedded}
      badge={t("privacy.badge")}
      badgeIcon={ShieldCheck}
      title={t("privacy.title")}
      subtitle={
        <div className="space-y-3">
          <p className="font-sans text-xs font-semibold uppercase tracking-[0.08em] text-text-faint">
            {t("privacy.updated_label")} <span className="text-text">{t("privacy.updated_date")}</span>
          </p>
          <p>{t("privacy.intro")}</p>
        </div>
      }
    >
      <section className="space-y-3">
        <h2 className="font-sans text-lg font-bold text-text flex items-center gap-2.5">
          <span className="w-1.5 h-1.5 rounded-full bg-gold shrink-0" />
          {t("privacy.s1.title")}
        </h2>
        <ul className="space-y-2.5 ps-5 text-sm sm:text-[0.9375rem] text-text-muted leading-relaxed list-disc marker:text-gold">
          <li>
            <strong className="text-text font-semibold">{t("privacy.s1.account_label")}</strong> {t("privacy.s1.account_text")}
          </li>
          <li>
            <strong className="text-text font-semibold">{t("privacy.s1.subs_label")}</strong> {t("privacy.s1.subs_text")}
          </li>
          <li>
            <strong className="text-text font-semibold">{t("privacy.s1.ai_label")}</strong> {t("privacy.s1.ai_text")}
          </li>
          <li>
            <strong className="text-text font-semibold">{t("privacy.s1.not_label")}</strong> {t("privacy.s1.not_text")}
          </li>
        </ul>
      </section>

      <section className="space-y-3">
        <h2 className="font-sans text-lg font-bold text-text flex items-center gap-2.5">
          <span className="w-1.5 h-1.5 rounded-full bg-gold shrink-0" />
          {t("privacy.s2.title")}
        </h2>
        <ul className="space-y-2.5 ps-5 text-sm sm:text-[0.9375rem] text-text-muted leading-relaxed list-disc marker:text-gold">
          <li>{t("privacy.s2.item1")}</li>
          <li>{t("privacy.s2.item2")}</li>
          <li>{t("privacy.s2.item3")}</li>
        </ul>
      </section>

      <section className="space-y-3">
        <h2 className="font-sans text-lg font-bold text-text flex items-center gap-2.5">
          <span className="w-1.5 h-1.5 rounded-full bg-gold shrink-0" />
          {t("privacy.s3.title")}
        </h2>
        <p className="text-sm sm:text-[0.9375rem] text-text-muted leading-relaxed">
          {t("privacy.s3.intro")}
        </p>
        <ul className="space-y-2.5 ps-5 text-sm sm:text-[0.9375rem] text-text-muted leading-relaxed list-disc marker:text-gold">
          <li>
            <strong className="text-text font-semibold">{t("privacy.s3.firebase_label")}</strong> {t("privacy.s3.firebase_text")}
          </li>
          <li>
            <strong className="text-text font-semibold">{t("privacy.s3.anthropic_label")}</strong> {t("privacy.s3.anthropic_text")}
          </li>
          <li>
            <strong className="text-text font-semibold">{t("privacy.s3.vercel_label")}</strong> {t("privacy.s3.vercel_text")}
          </li>
        </ul>
        <p className="text-sm sm:text-[0.9375rem] text-text font-medium leading-relaxed bg-bg-3 border border-border-2 rounded-xl px-4 py-3">
          {t("privacy.s3.never_sell")}
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="font-sans text-lg font-bold text-text flex items-center gap-2.5">
          <span className="w-1.5 h-1.5 rounded-full bg-gold shrink-0" />
          {t("privacy.s4.title")}
        </h2>
        <p className="text-sm sm:text-[0.9375rem] text-text-muted leading-relaxed">
          {t("privacy.s4.before_email")}
          <a
            href="mailto:kiouzohir@gmail.com"
            dir="ltr"
            className="inline-flex items-center gap-1 text-gold-2 font-semibold hover:underline"
          >
            <Mail size={14} className="shrink-0" />
            kiouzohir@gmail.com
          </a>
          .
        </p>
      </section>
    </InfoPageShell>
  );
}
