import { useTranslation } from 'react-i18next';
import { Languages } from 'lucide-react';

export function LanguageSwitcher() {
  const { i18n } = useTranslation();

  const toggleLanguage = () => {
    const newLang = i18n.language === 'en' ? 'my' : 'en';
    i18n.changeLanguage(newLang);
  };

  return (
    <button
      onClick={toggleLanguage}
      className="flex items-center gap-1.5 lg:gap-2 px-2.5 lg:px-4 py-2 rounded-lg glass-input hover:bg-[var(--primary-soft)] hover:border-[var(--primary)] transition-all"
      aria-label="Switch language"
    >
      <Languages className="h-3.5 w-3.5 lg:h-4 lg:w-4 text-[var(--primary)]" />
      <span className="text-xs lg:text-sm font-semibold text-gray-700">
        {i18n.language === 'en' ? 'မြန်မာ' : 'EN'}
      </span>
    </button>
  );
}
