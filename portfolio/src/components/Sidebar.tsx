import { motion, LayoutGroup } from "framer-motion";
import { useTranslation } from "react-i18next";
import { ISidebar } from "../interfaces";
import { Toggle } from "../components";
import { navItems } from "../data";
import { useSectionNavigation } from "../hooks";

const ITEM_SIZE = 48;
const ITEM_GAP = 24;
const STEP = ITEM_SIZE + ITEM_GAP;

const spring = {
  type: "spring" as const,
  stiffness: 380,
  damping: 28,
  mass: 0.8,
};

const SideBar = ({ section }: ISidebar) => {
  const { t } = useTranslation();
  const navigate = useSectionNavigation();
  const activeIndex = Math.max(navItems.findIndex((item) => item.href === section), 0);

  return (
    <aside className="fixed left-0 top-0 h-screen w-16 hidden xl:flex flex-col items-center justify-center z-40">
      <LayoutGroup>
        <nav className="flex flex-col items-center space-y-6">
          <div className="relative flex flex-col items-center gap-6">
            <span
              aria-hidden
              className="absolute left-1/2 w-px -translate-x-1/2 rounded-full bg-border"
              style={{ top: ITEM_SIZE / 2, height: (navItems.length - 1) * STEP }}
            />
            <motion.span
              aria-hidden
              className="absolute left-1/2 w-px -translate-x-1/2 rounded-full bg-linear-to-b from-brand via-brand-2 to-brand-3"
              style={{ top: ITEM_SIZE / 2 }}
              initial={false}
              animate={{ height: activeIndex * STEP }}
              transition={spring}
            />
  
            {navItems.map((item) => {
              const isActive = section === item.href;
              return (
                <a
                  key={item.href}
                  href={`#${item.href}`}
                  onClick={(event) => navigate(item.href, event)}
                  aria-current={isActive ? "true" : undefined}
                  className="group w-12 h-12 relative flex items-center justify-center cursor-pointer"
                >
                  <span className="absolute inset-1.5 rounded-xl bg-background" />
  
                  {isActive && (
                    <>
                      <motion.span
                        layoutId="tabIndicator"
                        className="absolute inset-0 rounded-2xl bg-linear-135 from-brand via-brand-2 to-brand-3 shadow-[0_0_20px_-6px_rgba(var(--brand-rgb),0.25)]"
                        transition={spring}
                      />
                      <motion.span
                        key={`pulse-${section}`}
                        className="absolute inset-0 rounded-2xl border border-brand"
                        initial={{ scale: 1, opacity: 0.7 }}
                        animate={{ scale: 1.45, opacity: 0 }}
                        transition={{ duration: 0.6, delay: 0.15, ease: "easeOut" }}
                      />
                    </>
                  )}
  
                  <motion.div
                    key={isActive ? `active-${item.href}` : item.href}
                    className={`relative transition-colors duration-300 ${
                      isActive ? "text-primary-foreground" : "text-muted-foreground group-hover:text-brand"
                    }`}
                    style={{ fontSize: "1.5rem" }}
                    initial={isActive ? { scale: 0.7, rotate: -8 } : false}
                    animate={{ scale: 1, rotate: 0 }}
                    whileHover={{ scale: 1.12 }}
                    whileTap={{ scale: 0.9 }}
                    transition={{ type: "spring", stiffness: 500, damping: 18 }}
                  >
                    {item.icon}
                  </motion.div>
  
                  <span className="pointer-events-none absolute left-full ml-3 whitespace-nowrap rounded-md border border-brand/30 bg-background px-2.5 py-1 text-xs font-semibold text-brand opacity-0 -translate-x-2 transition-all duration-200 group-hover:opacity-100 group-hover:translate-x-0">
                    {t(`nav_${item.href}`)}
                  </span>
                </a>
              );
            })}
          </div>

          <Toggle isHeader={false}/>
        </nav>
      </LayoutGroup>
    </aside>
  );
};

export default SideBar;
