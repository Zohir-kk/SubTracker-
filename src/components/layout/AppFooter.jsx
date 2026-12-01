import { useLanguage } from "../../providers/LanguageProvider";
import { INFO_NAV_ITEMS } from "../../lib/navigation";
import { cn } from "../../lib/utils";

/**
 * AppFooter renders the copyright notice, rights reserved text, and resource/legal links.
 */
export function AppFooter({ onNavigate, className, linkClassName }) {
  const { t } = useLanguage();
  const year = new Date().getFullYear();

  return (
    <footer
      className={cn(
        "mt-auto border-t border-border-2 ps-4 pe-4 md:ps-6 md:pe-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs font-sans text-text-faint",
        className,
      )}
    >
      <div className="text-center sm:text-start">
        {t("footer.rights", { year })}
      </div>

      <nav aria-label="Footer navigation" className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5">
        {INFO_NAV_ITEMS.map((item) => (
          <a
            key={item.page}
            href={item.href}
            onClick={(e) => {
              if (onNavigate) {
                e.preventDefault();
                onNavigate(item.page);
              }
            }}
            className={cn(
              "font-medium text-text-faint hover:text-gold transition-colors",
              linkClassName,
            )}
          >
            {t(item.labelKey)}
          </a>
        ))}
      </nav>
    </footer>
  );
}
