import { useEffect, useRef, useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { TbCheck, TbChevronDown } from "react-icons/tb";
import { LANGUAGES, type Language } from "../i18n";

const BrazilFlag = () => (
  <svg viewBox="0 0 28 20" className="h-3.5 w-5 shrink-0 overflow-hidden rounded-[3px]" aria-hidden>
    <rect width="28" height="20" fill="#009c3b" />
    <path d="M14 2.5 25.5 10 14 17.5 2.5 10Z" fill="#ffdf00" />
    <circle cx="14" cy="10" r="4.6" fill="#002776" />
    <path d="M9.6 9.1c3-.9 6.1-.5 8.8.9" stroke="#fff" strokeWidth="0.9" fill="none" />
  </svg>
);

const UsaFlag = () => (
  <svg viewBox="0 0 28 20" className="h-3.5 w-5 shrink-0 overflow-hidden rounded-[3px]" aria-hidden>
    <rect width="28" height="20" fill="#fff" />
    {[0, 2, 4, 6, 8, 10, 12].map((i) => (
      <rect key={i} y={(i * 20) / 13} width="28" height={20 / 13} fill="#b22234" />
    ))}
    <rect width="12" height={(20 / 13) * 7} fill="#3c3b6e" />
  </svg>
);

const options: Record<Language, { label: string; short: string; flag: ReactNode }> = {
  pt: { label: "Português", short: "PT", flag: <BrazilFlag /> },
  en: { label: "English", short: "EN", flag: <UsaFlag /> },
};

const LanguageSwitcher = () => {
  const { i18n, t } = useTranslation();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const current = (LANGUAGES.includes(i18n.language as Language) ? i18n.language : "pt") as Language;

  useEffect(() => {
    if (!open) return;
    const onPointer = (event: PointerEvent) => {
      if (!ref.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && setOpen(false);
    document.addEventListener("pointerdown", onPointer);
    window.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const select = (language: Language) => {
    setOpen(false);
    if (language !== current) i18n.changeLanguage(language);
  };

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={t("language_label")}
        className={`flex h-10 items-center gap-2 rounded-xl border px-3 text-xs font-semibold transition-colors ${
          open ? "border-foreground/30 bg-muted" : "border-border hover:border-foreground/30"
        }`}
      >
        {options[current].flag}
        <span>{options[current].short}</span>
        <TbChevronDown className={`size-3.5 text-muted-foreground transition-transform duration-200 ${open ? "rotate-180" : ""}`} />
      </button>

      <AnimatePresence>
        {open && (
          <motion.ul
            role="listbox"
            aria-label={t("language_label")}
            className="absolute right-0 top-full mt-2 w-44 overflow-hidden rounded-xl border border-border bg-background/95 p-1.5 shadow-[0_20px_40px_-15px_rgba(0,0,0,0.5)] backdrop-blur-xl"
            initial={{ opacity: 0, y: -6, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.97 }}
            transition={{ duration: 0.16, ease: "easeOut" }}
          >
            {LANGUAGES.map((language) => {
              const active = language === current;
              return (
                <li key={language}>
                  <button
                    type="button"
                    role="option"
                    aria-selected={active}
                    onClick={() => select(language)}
                    className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-colors ${
                      active ? "bg-muted font-semibold" : "text-muted-foreground hover:bg-muted/60 hover:text-foreground"
                    }`}
                  >
                    {options[language].flag}
                    <span className="flex-1 text-left">{options[language].label}</span>
                    {active && <TbCheck className="size-4" />}
                  </button>
                </li>
              );
            })}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
};

export default LanguageSwitcher;
