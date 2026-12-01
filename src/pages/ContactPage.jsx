import { useState } from "react";
import { Mail, Send, Copy, Check, ExternalLink } from "lucide-react";
import { useLanguage } from "../providers/LanguageProvider";
import { useStore } from "../store/useStore";
import { useToast } from "../components/ui/Toast";
import { InfoPageShell } from "../components/layout/InfoPageShell";

const SUPPORT_EMAIL = "kiouzohir@gmail.com";
const CATEGORIES = ["bug", "feature", "billing", "other"];

/**
 * ContactPage provides a categorized support & feedback form with Gmail compose,
 * native mailto app launch, and one-click clipboard fallbacks.
 */
export function ContactPage({ onBack, onNavigate, embedded = false }) {
  const { t } = useLanguage();
  const { user, profile } = useStore();
  const { addToast } = useToast();

  const [category, setCategory] = useState("bug");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedMessage, setCopiedMessage] = useState(false);

  const buildEmailPayload = () => {
    const categoryLabel = t(`contact.cat.${category}`);
    const fullSubject = `[SubDz - ${categoryLabel}] ${subject.trim() || categoryLabel}`;
    const metaLines = [
      `Category: ${categoryLabel}`,
      user?.email ? `User: ${user.email}` : null,
      profile?.currency ? `Currency: ${profile.currency}` : null,
    ]
      .filter(Boolean)
      .join("\n");

    const fullBody = `${message.trim()}\n\n---\n${metaLines}`;
    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(SUPPORT_EMAIL)}&su=${encodeURIComponent(fullSubject)}&body=${encodeURIComponent(fullBody)}`;

    return { fullSubject, fullBody, gmailUrl };
  };

  const copyText = async (text) => {
    if (!navigator.clipboard?.writeText) return false;
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      return false;
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!message.trim()) return;

    const { fullSubject, fullBody, gmailUrl } = buildEmailPayload();
    // Copy first so the user keeps their draft even if a popup blocker intercepts Gmail.
    copyText(`To: ${SUPPORT_EMAIL}\nSubject: ${fullSubject}\n\n${fullBody}`);

    window.open(gmailUrl, "_blank", "noopener,noreferrer");
    setSubmitted(true);
    addToast(t("contact.toast_opened"), "success");
  };

  const handleCopyMessage = async () => {
    if (!message.trim()) {
      addToast(t("contact.err_message"), "error");
      return;
    }
    const { fullSubject, fullBody } = buildEmailPayload();
    const ok = await copyText(`To: ${SUPPORT_EMAIL}\nSubject: ${fullSubject}\n\n${fullBody}`);
    if (ok) {
      setCopiedMessage(true);
      addToast(t("contact.message_copied"), "success");
      setTimeout(() => setCopiedMessage(false), 2000);
    }
  };

  const handleCopyEmail = async () => {
    const ok = await copyText(SUPPORT_EMAIL);
    if (ok) {
      setCopiedEmail(true);
      addToast(t("contact.copied"), "success");
      setTimeout(() => setCopiedEmail(false), 2000);
    } else {
      addToast(SUPPORT_EMAIL, "info");
    }
  };

  const { gmailUrl } = buildEmailPayload();

  const inputClasses =
    "w-full bg-bg border border-border-2 rounded-xl px-4 py-3 font-sans text-sm text-text outline-none focus:border-gold transition-colors placeholder:text-text-faint/60";
  const labelClasses =
    "block font-sans text-xs font-semibold uppercase tracking-[0.08em] text-text-faint mb-2";

  return (
    <InfoPageShell
      onBack={onBack}
      onNavigate={onNavigate}
      embedded={embedded}
      badge={t("contact.badge")}
      badgeIcon={Mail}
      title={t("contact.title")}
      subtitle={t("contact.subtitle")}
    >
      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label htmlFor="contact-category" className={labelClasses}>
            {t("contact.label.category")}
          </label>
          <select
            id="contact-category"
            value={category}
            onChange={(e) => {
              setCategory(e.target.value);
              setSubmitted(false);
            }}
            className={`${inputClasses} cursor-pointer`}
          >
            {CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {t(`contact.cat.${cat}`)}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="contact-subject" className={labelClasses}>
            {t("contact.label.subject")}
          </label>
          <input
            id="contact-subject"
            type="text"
            value={subject}
            onChange={(e) => {
              setSubject(e.target.value);
              setSubmitted(false);
            }}
            placeholder={t("contact.placeholder.subject")}
            className={inputClasses}
          />
        </div>

        <div>
          <label htmlFor="contact-message" className={labelClasses}>
            {t("contact.label.message")}
          </label>
          <textarea
            id="contact-message"
            required
            rows={5}
            value={message}
            onChange={(e) => {
              setMessage(e.target.value);
              setSubmitted(false);
            }}
            placeholder={t("contact.placeholder.message")}
            className={`${inputClasses} resize-y min-h-[120px]`}
          />
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-gold text-[#020d0d] font-sans text-xs font-bold uppercase tracking-[0.06em] hover:opacity-90 transition-opacity cursor-pointer"
          >
            <Send size={15} />
            <span>{t("contact.submit")}</span>
            <ExternalLink size={13} />
          </button>

          <button
            type="button"
            onClick={handleCopyMessage}
            className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-bg-3 border border-border-2 text-xs font-semibold uppercase tracking-[0.06em] text-text hover:border-gold hover:text-gold transition-colors cursor-pointer"
          >
            {copiedMessage ? <Check size={15} className="text-green" /> : <Copy size={15} />}
            <span>{copiedMessage ? t("contact.message_copied") : t("contact.copy_message")}</span>
          </button>
        </div>

        {submitted && (
          <div className="p-4 rounded-xl bg-green/10 border border-green/25 text-text text-xs leading-relaxed space-y-2">
            <div className="font-semibold text-green">{t("contact.submitted_hint")}</div>
            <div className="pt-1">
              <a
                href={gmailUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-gold-2 hover:underline inline-flex items-center gap-1"
              >
                {t("contact.submit")} <ExternalLink size={12} />
              </a>
            </div>
          </div>
        )}
      </form>

      <div className="border-t border-border-2 pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="font-sans text-xs font-semibold uppercase tracking-[0.08em] text-text-faint">
            {t("contact.direct_label")}
          </div>
          <a
            href={`mailto:${SUPPORT_EMAIL}`}
            dir="ltr"
            className="inline-flex items-center gap-2 font-sans text-sm font-semibold text-gold-2 hover:underline"
          >
            <Mail size={15} />
            <span>{SUPPORT_EMAIL}</span>
          </a>
        </div>

        <button
          type="button"
          onClick={handleCopyEmail}
          className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl bg-bg-3 border border-border-2 text-xs font-semibold text-text hover:border-gold hover:text-gold transition-colors cursor-pointer shrink-0"
        >
          {copiedEmail ? <Check size={14} className="text-green" /> : <Copy size={14} />}
          <span>{copiedEmail ? t("contact.copied") : t("contact.copy_btn")}</span>
        </button>
      </div>
    </InfoPageShell>
  );
}
