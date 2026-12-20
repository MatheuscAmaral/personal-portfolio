import { type MouseEvent, type Ref } from "react";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { TbArrowUpRight, TbCircleCheckFilled } from "react-icons/tb";
import { IProject } from "../../interfaces";
import ProjectMedia from "./ProjectMedia";
import ProjectTitle from "./ProjectTitle";
import { useMediaQuery } from "../../hooks";

interface ProjectCardProps {
  project: IProject;
  featured?: boolean;
  reversed?: boolean;
  onOpen: (project: IProject) => void;
  ref?: Ref<HTMLElement>;
}

const trackSpotlight = (event: MouseEvent<HTMLElement>) => {
  const rect = event.currentTarget.getBoundingClientRect();
  event.currentTarget.style.setProperty("--x", `${event.clientX - rect.left}px`);
  event.currentTarget.style.setProperty("--y", `${event.clientY - rect.top}px`);
};

const ProjectCard = ({ project, featured = false, reversed = false, onOpen, ref }: ProjectCardProps) => {
  const { t } = useTranslation();
  const highlights = t(project.highlightsKey, { returnObjects: true }) as string[];
  const isLarge = useMediaQuery("(min-width: 1024px)");
  const wide = featured && isLarge;

  return (
    <motion.article
      ref={ref}
      layout
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      onMouseMove={trackSpotlight}
      className={`group relative overflow-hidden rounded-2xl border border-border bg-card/40 p-5 backdrop-blur-sm transition-colors duration-300 hover:border-brand/40 md:p-7 ${
        wide
          ? `grid items-center gap-8 ${reversed ? "grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)]" : "grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)]"}`
          : "flex flex-col gap-6"
      }`}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100 bg-[radial-gradient(500px_circle_at_var(--x)_var(--y),rgba(var(--brand-rgb),0.10),transparent_60%)]"
      />

      <div className={`relative ${wide && reversed ? "order-last" : ""} ${wide ? "" : "aspect-[6/5] shrink-0"}`}>
        <ProjectMedia project={project} fill={!wide} />
      </div>

      <div className="relative flex min-w-0 flex-1 flex-col gap-4 text-start">
        <div className={`flex items-center gap-2 text-xs ${wide ? "flex-wrap" : "min-w-0"}`}>
          {featured && (
            <span className="shrink-0 rounded-full bg-linear-135 from-brand via-brand-2 to-brand-3 px-2.5 py-1 font-semibold text-primary-foreground">
              {t("projects_featured")}
            </span>
          )}
          <span className="shrink-0 rounded-full border border-brand/30 bg-brand/10 px-2.5 py-1 font-semibold text-brand">
            {project.company}
          </span>
          <span className={`text-muted-foreground ${wide ? "" : "truncate"}`}>
            {t(project.roleKey)} · {project.period}
          </span>
        </div>

        <div className="flex flex-col gap-1">
          <h2 className={`font-bold ${wide ? "text-3xl" : "truncate text-xl"}`}>
            <ProjectTitle title={t(project.titleKey)} />
          </h2>
          <p className={`text-sm font-medium text-brand ${wide ? "" : "truncate"}`}>{t(project.taglineKey)}</p>
        </div>

        <p className={`text-sm text-muted-foreground ${wide ? "" : "line-clamp-3 min-h-[3lh]"}`}>
          {t(project.descriptionKey)}
        </p>

        <ul className="flex flex-col gap-2">
          {highlights.slice(0, wide ? 4 : 3).map((item) => (
            <li key={item} className="flex items-start gap-2 text-sm">
              <TbCircleCheckFilled className="mt-0.5 size-4 shrink-0 text-brand" />
              <span className={wide ? "" : "line-clamp-1"}>{item}</span>
            </li>
          ))}
        </ul>

        <div className="mt-auto flex flex-wrap items-center justify-between gap-4 pt-2">
          <div className="flex flex-wrap gap-1.5">
            {project.technologies.map((tech) => (
              <span
                key={tech.name}
                className="inline-flex items-center gap-1.5 rounded-md border border-border bg-background/60 px-2 py-1 text-xs text-muted-foreground transition-colors group-hover:border-brand/20"
              >
                <span className="text-brand">{tech.icon}</span>
                {tech.name}
              </span>
            ))}
          </div>

          <button
            type="button"
            onClick={() => onOpen(project)}
            className="inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-semibold text-brand transition-colors hover:bg-brand/10"
          >
            {t("projects_view_details")}
            <TbArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>
        </div>
      </div>
    </motion.article>
  );
};

export default ProjectCard;
