import { useTranslation } from "react-i18next";
import { FaGithubAlt, FaLinkedinIn } from "react-icons/fa";
import { TbMail } from "react-icons/tb";
import { useSectionNavigation } from "../hooks";

const socials = [
  { label: "GitHub", href: "https://github.com/MatheuscAmaral", icon: <FaGithubAlt /> },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/matheus-amaral-00762b265/", icon: <FaLinkedinIn /> },
];

const Footer = () => {
  const { t } = useTranslation();
  const navigate = useSectionNavigation();
  const year = new Date().getFullYear();

  return (
    <footer className="absolute left-0 w-full border-t border-border">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 px-5 pt-10 pb-24 text-center sm:px-8 md:flex-row md:justify-between md:py-8 md:text-start lg:px-10">
        <div className="flex flex-col gap-1">
          <p className="text-sm font-bold tracking-wide">
            MATHEUS <span className="text-muted-foreground">AMARAL</span>
          </p>
          <p className="text-xs text-muted-foreground">{t("footer_role")}</p>
        </div>

        <div className="flex items-center gap-2">
          {socials.map(({ label, href, icon }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noreferrer"
              aria-label={label}
              className="flex size-10 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-brand/40 hover:text-foreground"
            >
              {icon}
            </a>
          ))}
          <button
            type="button"
            onClick={() => navigate("contact")}
            aria-label={t("footer_contact")}
            className="flex size-10 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-brand/40 hover:text-foreground"
          >
            <TbMail className="size-[1.1rem]" />
          </button>
        </div>

        <p className="text-xs text-muted-foreground">
          © {year} Matheus Amaral. {t("footer_rights")}
        </p>
      </div>
    </footer>
  );
};

export default Footer;
