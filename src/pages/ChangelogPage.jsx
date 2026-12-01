import { Sparkles } from "lucide-react";
import { useLanguage } from "../providers/LanguageProvider";
import { InfoPageShell } from "../components/layout/InfoPageShell";

const RELEASES = [
  { id: "v1_4", badgeType: "new" },
  { id: "v1_3", badgeType: "improvement" },
  { id: "v1_2", badgeType: "improvement" },
  { id: "v1_1", badgeType: "new" },
];

/**
 * ChangelogPage displays a lightweight release timeline showing ongoing SubDz updates.
 */
export function ChangelogPage({ onBack, onNavigate, embedded = false }) {
  const { t } = useLanguage();

  return (
    <InfoPageShell
      onBack={onBack}
      onNavigate={onNavigate}
      embedded={embedded}
      badge={t("changelog.badge")}
      badgeIcon={Sparkles}
      title={t("changelog.title")}
      subtitle={t("changelog.subtitle")}
    >
      <div className="relative space-y-6 before:content-[''] before:absolute before:top-2 before:bottom-2 before:start-[7px] before:w-px before:bg-border-2">
        {RELEASES.map((release, idx) => (
          <section key={release.id} className="relative ps-7">
            <span
              className={`absolute start-0 top-1.5 w-3.5 h-3.5 rounded-full border-2 ${
                idx === 0
                  ? "bg-gold border-bg-2 shadow-[0_0_10px_var(--gold)]"
                  : "bg-bg-3 border-border"
              }`}
              aria-hidden="true"
            />

            <div className="bg-bg-3/50 border border-border-2 rounded-xl p-5 space-y-3">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="font-mono text-xs font-semibold text-gold bg-gold-dim border border-border px-2.5 py-0.5 rounded-full">
                  {t(`changelog.${release.id}.version`)}
                </span>
                <span className="font-sans text-xs font-semibold uppercase tracking-[0.06em] text-text-faint">
                  {t(`changelog.${release.id}.date`)}
                </span>
                <span
                  className={`ms-auto font-sans text-xs font-semibold uppercase tracking-[0.06em] px-2.5 py-0.5 rounded-full border ${
                    release.badgeType === "new"
                      ? "bg-green/10 text-green border-green/25"
                      : "bg-bg-2 text-gold-2 border-border-2"
                  }`}
                >
                  {t(`changelog.tag.${release.badgeType}`)}
                </span>
              </div>

              <h2 className="font-sans text-base sm:text-lg font-bold text-text">
                {t(`changelog.${release.id}.title`)}
              </h2>

              <ul className="space-y-1.5 ps-4 text-sm text-text-muted leading-relaxed list-disc marker:text-gold">
                <li>{t(`changelog.${release.id}.item1`)}</li>
                <li>{t(`changelog.${release.id}.item2`)}</li>
                <li>{t(`changelog.${release.id}.item3`)}</li>
              </ul>
            </div>
          </section>
        ))}
      </div>
    </InfoPageShell>
  );
}
