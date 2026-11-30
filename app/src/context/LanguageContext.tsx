import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';

export type Lang = 'en' | 'es';

interface LanguageContextType {
  lang: Lang;
  setLang: (lang: Lang) => void;
  /** Returns the English or Spanish text for the current language. */
  tr: (en: string, es: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);
const STORAGE_KEY = 'lionnnlabs-lang';

function initialLang(): Lang {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === 'en' || saved === 'es') return saved;
  } catch {
    /* storage not available */
  }
  return typeof navigator !== 'undefined' && navigator.language?.toLowerCase().startsWith('es') ? 'es' : 'en';
}

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>(initialLang);

  const setLang = useCallback((next: Lang) => {
    setLangState(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      /* storage not available */
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const tr = useCallback((en: string, es: string) => (lang === 'es' ? es : en), [lang]);

  return <LanguageContext.Provider value={{ lang, setLang, tr }}>{children}</LanguageContext.Provider>;
}

export function useLang() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLang must be used within a LanguageProvider');
  return ctx;
}

/** Small EN | ES switch. */
export function LanguageToggle({ className = '', dark = false }: { className?: string; dark?: boolean }) {
  const { lang, setLang } = useLang();
  const base = dark ? 'text-neutral-400 hover:text-neutral-950' : 'text-white/50 hover:text-white';
  const active = dark ? 'text-neutral-950' : 'text-white';
  return (
    <div className={`flex items-center gap-1.5 text-[11px] md:text-xs tracking-wider ${className}`} role="group" aria-label="Language">
      {(['en', 'es'] as Lang[]).map((l, i) => (
        <span key={l} className="flex items-center gap-1.5">
          {i > 0 && <span className={dark ? 'text-neutral-300' : 'text-white/30'}>|</span>}
          <button
            onClick={() => setLang(l)}
            aria-pressed={lang === l}
            className={`min-w-0 min-h-0 uppercase transition-colors ${lang === l ? `${active} font-semibold` : base}`}
          >
            {l}
          </button>
        </span>
      ))}
    </div>
  );
}
