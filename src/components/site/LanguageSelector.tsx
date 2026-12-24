import { createContext, useContext, useState, type ReactNode } from "react";
export type Language = "en" | "fr" | "ar";
const LanguageContext = createContext<{ language: Language; setLanguage: (v: Language) => void }>({ language: "en", setLanguage: () => {} });
export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>("en");
  return <LanguageContext.Provider value={{ language, setLanguage }}>{children}</LanguageContext.Provider>;
}
export const useLanguage = () => useContext(LanguageContext);
export function LanguageSelector() {
  const { language, setLanguage } = useLanguage();
  return <label className="inline-flex items-center gap-2 text-xs font-semibold"><span className="sr-only">Language</span><select aria-label="Language" value={language} onChange={e => setLanguage(e.target.value as Language)} className="h-10 rounded-full border border-border bg-card px-3 text-foreground"><option value="en">EN · English</option><option value="fr">FR · Français</option><option value="ar">AR · العربية</option></select></label>;
}
