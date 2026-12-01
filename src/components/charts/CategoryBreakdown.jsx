import { useEffect, useState } from "react";
import { useStore } from "../../store/useStore.jsx";
import { formatCurrency, computeBreakdown } from "../../hooks/useSubscriptions.js";
import { Icon } from "../ui/Icon.jsx";
import { useLanguage } from "../../providers/LanguageProvider.jsx";
import { useExchangeRates } from "../../hooks/useExchangeRates.js";

function BreakdownRow({ item, animate, currency }) {
  return (
    <div className="flex items-center gap-2.5 mb-4">
        <div
          className="w-8 h-8 rounded-[10px] flex items-center justify-center text-[15px] shrink-0"
          style={{ background: `${item.color}15`, color: item.color }}
        >
          <Icon name={item.icon} size={16} />
        </div>
      <div className="flex-1 min-w-0">
        <div className="flex justify-between items-baseline mb-1.5">
          <span className="font-sans text-sm font-medium text-text">{item.label}</span>
          <span
            className="font-sans text-sm font-semibold tabular-nums"
            style={{ color: item.color }}
          >
            {formatCurrency(item.amount, currency)}
          </span>
        </div>
        <div className="h-[3px] bg-border-2 rounded-sm overflow-hidden">
          <div
            className="h-full rounded-sm transition-[width] duration-[900ms] ease-[cubic-bezier(0.23,1,0.32,1)]"
            style={{
              width: animate ? `${item.percent}%` : "0%",
              background: item.color,
            }}
          />
        </div>
      </div>
      <div className="font-sans text-xs font-medium text-text-faint min-w-[2.5rem] text-right tabular-nums shrink-0">
        {item.percent}%
      </div>
    </div>
  );
}

export function CategoryBreakdown() {
  const { t } = useLanguage();
  const { subscriptions, categories: CATEGORIES, profile } = useStore();
  const { convertToBase } = useExchangeRates();
  const breakdown = computeBreakdown(subscriptions, CATEGORIES, convertToBase);
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setAnimate(true), 150);
    return () => clearTimeout(timer);
  }, []);

  const total = breakdown.reduce((sum, item) => sum + item.amount, 0);

  return (
    <div className="bg-bg-2 border border-border-2 rounded-[14px] p-[18px]">
      <div className="flex items-center gap-2 mb-5">
        <div className="w-1.5 h-1.5 rounded-full bg-gold shrink-0" />
        <div className="font-sans text-base font-semibold text-text">{t('breakdown.title')}</div>
        <div className="ms-auto font-sans text-xs font-medium text-text-faint tracking-[0.04em] tabular-nums">
          {formatCurrency(total, profile.currency)}
        </div>
      </div>
      {breakdown.map((item) => (
        <BreakdownRow key={item.key} item={item} animate={animate} currency={profile.currency} />
      ))}
    </div>
  );
}
