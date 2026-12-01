import { useState, useEffect, useCallback } from 'react';
import { useStore } from '../store/useStore';

const CACHE_KEY = 'subdz_exchange_rates';
const CACHE_TIME = 1000 * 60 * 60 * 24; // 24 hours

/**
 * Custom hook to manage currency exchange rates and conversions.
 * Fetches daily rates from a global CDN and caches them in localStorage for 24 hours.
 * Always converts foreign currencies to the user's base profile currency,
 * prioritizing custom user-defined rates when multi-currency custom rates are enabled.
 *
 * @returns {{ rates: Object, loading: boolean, error: Error|null, convertToBase: Function, getRateInfo: Function }}
 */
export function useExchangeRates() {
  const { profile } = useStore();
  const [rates, setRates] = useState({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const baseCurrency = (profile?.currency || 'dzd').toLowerCase();

  useEffect(() => {
    async function fetchRates() {
      try {
        const cachedStr = localStorage.getItem(CACHE_KEY);
        if (cachedStr) {
          const cached = JSON.parse(cachedStr);
          if (cached.base === baseCurrency && Date.now() - cached.timestamp < CACHE_TIME) {
            setRates(cached.rates || {});
            return;
          }
        }

        setLoading(true);
        const res = await fetch(
          `https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/${baseCurrency}.json`
        );
        if (!res.ok) throw new Error('Network response was not ok');
        const data = await res.json();

        const newRates = data[baseCurrency] || {};
        setRates(newRates);

        localStorage.setItem(
          CACHE_KEY,
          JSON.stringify({
            base: baseCurrency,
            timestamp: Date.now(),
            rates: newRates,
          })
        );
      } catch (err) {
        console.error('Failed to fetch exchange rates:', err);
        setError(err);
      } finally {
        setLoading(false);
      }
    }

    fetchRates();
  }, [baseCurrency]);

  /**
   * Returns the multiplier to convert 1 unit of `fromCurrency` into `baseCurrency`,
   * along with whether a user-defined custom rate is active.
   */
  const getRateInfo = useCallback(
    (fromCurrency) => {
      if (!fromCurrency) return { rate: 1, isCustom: false };
      const from = fromCurrency.toLowerCase();
      if (from === baseCurrency) return { rate: 1, isCustom: false };

      // Custom rates are stored directly as "1 foreign = N baseCurrency" (e.g. 1 USD = 240 DZD).
      const customRate = profile?.customRates?.[from];
      if (profile?.multiCurrency && customRate && Number(customRate) > 0) {
        return { rate: Number(customRate), isCustom: true };
      }

      // Live API returns "1 baseCurrency = N foreign", so invert it to convert foreign -> base.
      const apiRate = rates?.[from];
      if (apiRate && Number(apiRate) > 0) {
        return { rate: 1 / Number(apiRate), isCustom: false };
      }

      return { rate: null, isCustom: false };
    },
    [baseCurrency, profile?.multiCurrency, profile?.customRates, rates]
  );

  /**
   * Converts an amount from `fromCurrency` into the user's base profile currency.
   */
  const convertToBase = useCallback(
    (amount, fromCurrency) => {
      const num = Number(amount);
      if (!num || isNaN(num)) return 0;
      const { rate } = getRateInfo(fromCurrency);
      if (!rate) return num;
      return num * rate;
    },
    [getRateInfo]
  );

  return { rates, loading, error, convertToBase, getRateInfo };
}
