import { useId, useState } from "react";
import { Eye, EyeOff, Lock } from "lucide-react";
import { useLanguage } from "../../providers/LanguageProvider.jsx";

/**
 * PasswordInput renders a password field with an accessible visibility toggle button.
 */
export function PasswordInput({
  id,
  name = "password",
  value,
  onChange,
  required = true,
  minLength,
  autoComplete = "current-password",
  placeholder = "••••••••",
}) {
  const [showPassword, setShowPassword] = useState(false);
  const { t } = useLanguage();
  const generatedId = useId();
  const inputId = id || generatedId;
  const warningId = `${inputId}-visibility-warning`;

  const toggleLabel = showPassword ? t("auth.hide_password") : t("auth.show_password");

  return (
    <div className="relative">
      <Lock
        size={16}
        aria-hidden="true"
        className="absolute start-3.5 top-1/2 -translate-y-1/2 text-text-faint/60 pointer-events-none"
      />
      <input
        id={inputId}
        name={name}
        type={showPassword ? "text" : "password"}
        required={required}
        minLength={minLength}
        autoComplete={autoComplete}
        /* Disable browser text transformations so unmasked passwords are never silently altered. */
        autoCorrect="off"
        autoCapitalize="none"
        spellCheck={false}
        value={value}
        onChange={onChange}
        className="w-full h-11 ps-10 pe-11 bg-bg border border-border-2 rounded-xl font-sans text-sm text-text focus:outline-none focus:border-gold transition-colors"
        placeholder={placeholder}
      />
      <button
        type="button"
        onClick={() => setShowPassword((prev) => !prev)}
        aria-pressed={showPassword}
        aria-label={toggleLabel}
        aria-describedby={warningId}
        title={toggleLabel}
        className="absolute end-1.5 top-1/2 -translate-y-1/2 z-10 w-8 h-8 flex items-center justify-center rounded-lg text-text-faint hover:text-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold transition-colors cursor-pointer bg-transparent border-none"
      >
        {showPassword ? <EyeOff size={16} aria-hidden="true" /> : <Eye size={16} aria-hidden="true" />}
      </button>
      <span id={warningId} className="sr-only">
        {t("auth.password_visible_warning")}
      </span>
    </div>
  );
}
