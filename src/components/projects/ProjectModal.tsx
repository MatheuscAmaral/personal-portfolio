import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { TbCircleCheckFilled, TbX } from "react-icons/tb";
import { IProject } from "../../interfaces";
import ProjectMedia from "./ProjectMedia";
import ProjectTitle from "./ProjectTitle";

interface ProjectModalProps {
  project: IProject | null;
  onClose: () => void;
}

const ProjectModal = ({ project, onClose }: ProjectModalProps) => {
  const { t } = useTranslation();

  useEffect(() => {
    if (!project) return;
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && onClose();
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = overflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [project, onClose]);

  const highlights = project ? (t(project.highlightsKey, { returnObjects: true }) as string[]) : [];

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          className="fixed inset-0 z-[60] flex items-end justify-center bg-black/60 p-0 backdrop-blur-sm md:items-center md:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={t(project.titleKey)}
            className="relative max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-t-2xl border border-border bg-background text-start shadow-2xl md:rounded-2xl"
            initial={{ y: 60, opacity: 0, scale: 0.98 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 40, opacity: 0, scale: 0.98 }}
            transition={{ type: "spring", stiffness: 260, damping: 28 }}
            onClick={(event) => event.stopPropagation()}
          >
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-border bg-background/90 px-6 py-4 backdrop-blur-md">
              <div className="flex flex-col">
                <span className="text-xs font-semibold text-brand">{project.company}</span>
                <h2 className="text-xl font-bold"><ProjectTitle title={t(project.titleKey)} /></h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label={t("projects_close")}
                className="rounded-lg p-2 text-muted-foreground transition-colors hover:bg-brand/10 hover:text-brand"
              >
                <TbX className="size-5" />
              </button>
            </div>

            <div className="flex flex-col gap-8 p-6">
              <div className={project.images?.length ? "" : "mx-auto w-full max-w-xl"}>
                <ProjectMedia project={project} />
              </div>

              <dl className="grid grid-cols-3 gap-4 rounded-xl border border-border p-4">
                {[
                  ["projects_company", project.company],
                  ["projects_role", t(project.roleKey)],
                  ["projects_period", project.period],
                ].map(([label, value]) => (
                  <div key={label} className="flex flex-col gap-1">
                    <dt className="text-xs text-muted-foreground">{t(label)}</dt>
                    <dd className="text-sm font-semibold">{value}</dd>
                  </div>
                ))}
              </dl>

              <div className="flex flex-col gap-2">
                <p className="text-lg font-semibold text-brand">{t(project.taglineKey)}</p>
                <p className="text-muted-foreground">{t(project.descriptionKey)}</p>
              </div>

              <div className="flex flex-col gap-3">
                <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
                  {t("projects_highlights")}
                </h3>
                <ul className="grid gap-3 md:grid-cols-2">
                  {highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2 rounded-lg border border-border bg-card/40 p-3 text-sm">
                      <TbCircleCheckFilled className="mt-0.5 size-4 shrink-0 text-brand" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-col gap-3">
                <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
                  {t("projects_stack")}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech.name}
                      className="inline-flex items-center gap-1.5 rounded-md border border-brand/20 bg-brand/5 px-2.5 py-1.5 text-sm"
                    >
                      <span className="text-brand">{tech.icon}</span>
                      {tech.name}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ProjectModal;
