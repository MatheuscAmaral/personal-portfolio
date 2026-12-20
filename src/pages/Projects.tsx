import { useCallback, useState } from "react";
import { AnimatePresence, LayoutGroup, motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { projects } from "../data";
import { IProject, ProjectCategory } from "../interfaces";
import ProjectCard from "../components/projects/ProjectCard";
import ProjectModal from "../components/projects/ProjectModal";
import { useMediaQuery } from "../hooks";

type Filter = "all" | ProjectCategory;

const filters: Filter[] = ["all", "web", "mobile", "backend"];

const headerVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

const Projects = () => {
  const { t } = useTranslation();
  const [filter, setFilter] = useState<Filter>("all");
  const [selected, setSelected] = useState<IProject | null>(null);
  const closeModal = useCallback(() => setSelected(null), []);

  const visible = projects.filter((project) => filter === "all" || project.category === filter);
  const isLarge = useMediaQuery("(min-width: 1024px)");
  const featured = isLarge ? visible.filter((project) => project.featured) : [];
  const others = visible.filter((project) => !featured.includes(project));

  const count = (value: Filter) =>
    value === "all" ? projects.length : projects.filter((project) => project.category === value).length;

  return (
    <section id="projects" className="flex w-full flex-col gap-10 pt-32 xl:pt-40">
      <motion.div
        className="flex flex-col gap-6"
        variants={headerVariants}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.3 }}
      >
        <motion.span
          variants={itemVariants}
          className="w-fit font-mono text-xs uppercase tracking-[0.3em] text-brand"
        >
          02 · {t("projects_eyebrow")}
        </motion.span>
        <motion.h1 variants={itemVariants} className="flex flex-wrap items-center gap-2 text-3xl font-bold md:text-5xl">
          <span>{t("projects_title_recent")}</span>
          <span className="text-gradient-animated">{t("projects_title_work")}</span>
        </motion.h1>
        <motion.p variants={itemVariants} className="max-w-2xl text-sm text-muted-foreground md:text-lg">
          {t("projects_intro")}
        </motion.p>

        <motion.div variants={itemVariants}>
          <LayoutGroup id="project-filters">
            <div className="flex w-fit flex-wrap gap-1 rounded-xl border border-border bg-card/40 p-1 backdrop-blur-sm">
              {filters.map((value) => {
                const active = filter === value;
                return (
                  <button
                    key={value}
                    type="button"
                    onClick={() => setFilter(value)}
                    className={`relative rounded-lg px-3.5 py-1.5 text-sm font-semibold transition-colors ${
                      active ? "text-primary-foreground" : "text-muted-foreground hover:text-brand"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="project-filter-pill"
                        className="absolute inset-0 rounded-lg bg-linear-135 from-brand via-brand-2 to-brand-3"
                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      />
                    )}
                    <span className="relative flex items-center gap-1.5">
                      {t(`projects_filter_${value}`)}
                      <span className={`text-xs ${active ? "opacity-80" : "opacity-50"}`}>{count(value)}</span>
                    </span>
                  </button>
                );
              })}
            </div>
          </LayoutGroup>
        </motion.div>
      </motion.div>

      <LayoutGroup id="project-cards">
        <motion.div layout className="flex flex-col gap-6">
          <AnimatePresence mode="popLayout">
            {featured.map((project, index) => (
              <ProjectCard
                key={project.id}
                project={project}
                featured
                reversed={index % 2 === 1}
                onOpen={setSelected}
              />
            ))}
          </AnimatePresence>

          <motion.div layout className="grid gap-6 md:grid-cols-2">
            <AnimatePresence mode="popLayout">
              {others.map((project) => (
                <ProjectCard key={project.id} project={project} featured={project.featured} onOpen={setSelected} />
              ))}
            </AnimatePresence>
          </motion.div>
        </motion.div>
      </LayoutGroup>

      <ProjectModal project={selected} onClose={closeModal} />
    </section>
  );
};

export default Projects;
