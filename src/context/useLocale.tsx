import { createContext, useContext, useState } from "react";
import { Locale } from "@/app/translation";

const LocaleContext = createContext({
  locale: "ptBr" as Locale,
  setLocale: (l: Locale) => {}
});

export function LocaleProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocale] = useState<Locale>("ptBr");
  return (
    <LocaleContext.Provider value={{ locale, setLocale }}>
      {children}
    </LocaleContext.Provider>
  );
}

export const useLocale = () => useContext(LocaleContext);