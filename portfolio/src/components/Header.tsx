import { useEffect, type MouseEvent } from "react";
import { AnimatePresence, LayoutGroup, motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { FaGithubAlt, FaLinkedinIn, FaPaperPlane } from "react-icons/fa";
import { LuMoon, LuSunDim } from "react-icons/lu";
import { TbArrowUpRight } from "react-icons/tb";
import { IHeader, type INavItems } from "../interfaces";
import { navItems } from "../data";
import { useSectionNavigation, useTheme } from "../hooks";
import memoji from "../assets/memoji-matheus.webp";
import LanguageSwitcher from "./LanguageSwitcher";

const socials = [
  { href: "https://github.com/MatheuscAmaral", label: "GitHub", icon: <FaGithubAlt /> },
  { href: "https://www.linkedin.com/in/matheus-amaral-00762b265/", label: "LinkedIn", icon: <FaLinkedinIn /> },
];

const panelVariants = {
  closed: { clipPath: "circle(0px at calc(100% - 2.5rem) 2.25rem)" },
  open: {
    clipPath: "circle(150% at calc(100% - 2.5rem) 2.25rem)",
    transition: { duration: 0.6, ease: [0.76, 0, 0.24, 1], staggerChildren: 0.06, delayChildren: 0.2 },
  },
  exit: {
    clipPath: "circle(0px at calc(100% - 2.5rem) 2.25rem)",
    transition: { duration: 0.45, ease: [0.76, 0, 0.24, 1] },
  },
};

const itemVariants = {
  closed: { opacity: 0, y: 16 },
  open: { opacity: 1, y: 0, transition: { duration: 0.35, ease: "easeOut" } },
};

const MenuIcon = ({ open }: { open: boolean }) => (
  <span className="relative block h-3.5 w-5">
    <motion.span
      className="absolute left-0 top-0 h-0.5 w-5 rounded-full bg-current"
      animate={open ? { top: 6, rotate: 45 } : { top: 0, rotate: 0 }}
      transition={{ duration: 0.3 }}
    />
    <motion.span
      className="absolute left-0 top-1.5 h-0.5 w-3.5 rounded-full bg-current"
      animate={{ opacity: open ? 0 : 1, x: open ? 8 : 0 }}
      transition={{ duration: 0.2 }}
    />
    <motion.span
      className="absolute left-0 h-0.5 w-5 rounded-full bg-current"
      animate={open ? { top: 6, rotate: -45 } : { top: 12, rotate: 0 }}
      transition={{ duration: 0.3 }}
    />
  </span>
);

const Header = ({ isOpen, setIsOpen, section }: IHeader) => {
  const { t } = useTranslation();
  const navigate = useSectionNavigation();
  const { theme, changeTheme } = useTheme();

  useEffect(() => {
    if (!isOpen) return;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && setIsOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = overflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [isOpen, setIsOpen]);

  const goTo = (id: string, event: MouseEvent<HTMLElement>) => {
    event.preventDefault();
    setIsOpen(false);
    requestAnimationFrame(() => navigate(id));
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className="relative z-10 flex items-center justify-between bg-background/80 px-5 py-4 backdrop-blur-md">
        <p className="text-sm font-semibold">
          MATHEUS <span className="text-muted-foreground">AMARAL</span>
        </p>
        <div className="flex items-center gap-2">
          <LanguageSwitcher />
          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Menu"
            aria-expanded={isOpen}
            className={`flex size-10 items-center justify-center rounded-xl border transition-colors xl:hidden ${
              isOpen ? "border-brand/50 bg-brand/10 text-brand" : "border-border hover:border-brand/40 hover:text-brand"
            }`}
          >
            <MenuIcon open={isOpen} />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="fixed inset-0 flex flex-col overflow-y-auto bg-background/95 px-5 pb-8 pt-24 backdrop-blur-xl xl:hidden"
            variants={panelVariants}
            initial="closed"
            animate="open"
            exit="exit"
          >
            <div
              aria-hidden
              className="pointer-events-none absolute -right-24 -top-24 size-80 rounded-full bg-brand/20 blur-3xl"
            />
            <div
              aria-hidden
              className="pointer-events-none absolute -bottom-24 -left-24 size-80 rounded-full bg-brand-3/10 blur-3xl"
            />

            <motion.div
              variants={itemVariants}
              className="relative flex items-center gap-4 rounded-2xl border border-border bg-card/50 p-4"
            >
              <img
                src={memoji}
                alt=""
                className="size-14 rounded-full bg-brand/10 object-cover object-top ring-2 ring-brand/40"
              />
              <div className="flex flex-col gap-1">
                <p className="font-semibold">Matheus Amaral</p>
                <span className="flex items-center gap-2 text-xs font-semibold text-brand">
                  <span className="relative flex size-2">
                    <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-500 opacity-75" />
                    <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
                  </span>
                  {t("open_to_new_projects")}
                </span>
              </div>
            </motion.div>

            <motion.p
              variants={itemVariants}
              className="relative mt-8 mb-3 font-mono text-xs uppercase tracking-[0.3em] text-muted-foreground"
            >
              {t("nav_navigation")}
            </motion.p>

            <LayoutGroup id="mobile-nav">
              <nav className="relative flex flex-col gap-1">
                {navItems.map((item: INavItems, index) => {
                  const active = section === item.href;
                  return (
                    <motion.a
                      key={item.href}
                      variants={itemVariants}
                      href={`#${item.href}`}
                      onClick={(event) => goTo(item.href, event)}
                      className={`group relative flex items-center gap-4 rounded-xl px-4 py-3.5 transition-colors ${
                        active ? "text-primary-foreground" : "hover:bg-brand/10"
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="mobile-nav-pill"
                          className="absolute inset-0 rounded-xl bg-linear-135 from-brand via-brand-2 to-brand-3 shadow-[0_10px_30px_-12px_rgba(var(--brand-rgb),0.25)]"
                        />
                      )}
                      <span
                        className={`relative font-mono text-xs ${active ? "opacity-70" : "text-brand"}`}
                      >
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className={`relative text-xl ${active ? "" : "text-muted-foreground group-hover:text-brand"}`}>
                        {item.icon}
                      </span>
                      <span className="relative flex-1 text-2xl font-semibold">{t(`nav_${item.href}`)}</span>
                      <TbArrowUpRight
                        className={`relative size-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${
                          active ? "" : "text-muted-foreground"
                        }`}
                      />
                    </motion.a>
                  );
                })}
              </nav>
            </LayoutGroup>

            <motion.div variants={itemVariants} className="relative mt-8 flex items-center justify-between gap-4">
              <span className="font-mono text-xs uppercase tracking-[0.3em] text-muted-foreground">
                {t("theme_label")}
              </span>
              <LayoutGroup id="mobile-theme">
                <div className="flex rounded-xl border border-border bg-card/50 p-1">
                  {(["light", "dark"] as const).map((value) => {
                    const active = (theme ?? "light") === value;
                    return (
                      <button
                        key={value}
                        type="button"
                        onClick={() => changeTheme(value)}
                        className={`relative flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-semibold transition-colors ${
                          active ? "text-primary-foreground" : "text-muted-foreground"
                        }`}
                      >
                        {active && (
                          <motion.span
                            layoutId="mobile-theme-pill"
                            className="absolute inset-0 rounded-lg bg-brand"
                            transition={{ type: "spring", stiffness: 380, damping: 30 }}
                          />
                        )}
                        <span className="relative">{value === "light" ? <LuSunDim /> : <LuMoon />}</span>
                        <span className="relative">{t(`theme_${value}`)}</span>
                      </button>
                    );
                  })}
                </div>
              </LayoutGroup>
            </motion.div>

            <motion.div variants={itemVariants} className="relative mt-auto flex flex-col gap-4 pt-10">
              <a
                href="#contact"
                onClick={(event) => goTo("contact", event)}
                className="flex items-center justify-center gap-3 rounded-xl bg-linear-135 from-brand via-brand-2 to-brand-3 p-4 font-semibold text-primary-foreground shadow-[0_10px_30px_-12px_rgba(var(--brand-rgb),0.25)]"
              >
                {t("get_in_touch")}
                <FaPaperPlane />
              </a>
              <div className="flex items-center justify-center gap-3">
                {socials.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={social.label}
                    className="flex size-11 items-center justify-center rounded-xl border border-border text-lg text-muted-foreground transition-colors hover:border-brand/40 hover:text-brand"
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;
