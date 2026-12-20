import { MouseEvent } from "react";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { marqueeSkills, skillAreas } from "../data";
import { ISkill, ISkillArea } from "../interfaces";

const headerVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

const spanClass: Record<NonNullable<ISkillArea["span"]>, string> = {
  wide: "md:col-span-2",
  full: "md:col-span-2 xl:col-span-3",
};

const trackSpotlight = (event: MouseEvent<HTMLElement>) => {
  const rect = event.currentTarget.getBoundingClientRect();
  event.currentTarget.style.setProperty("--x", `${event.clientX - rect.left}px`);
  event.currentTarget.style.setProperty("--y", `${event.clientY - rect.top}px`);
};

const SkillChip = ({ skill }: { skill: ISkill }) => {
  const { t } = useTranslation();
  return (
    <span className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-background/60 px-2.5 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:border-brand/40 hover:text-foreground">
      <span className="text-brand">{skill.icon}</span>
      {skill.nameKey ? t(skill.nameKey) : skill.name}
    </span>
  );
};

const AreaCard = ({ area, index }: { area: ISkillArea; index: number }) => {
  const { t } = useTranslation();
  const full = area.span === "full";

  return (
    <motion.article
      variants={itemVariants}
      onMouseMove={trackSpotlight}
      className={`group relative flex flex-col gap-6 overflow-hidden rounded-2xl border border-border bg-card/40 p-6 text-start backdrop-blur-sm transition-colors duration-300 hover:border-brand/40 ${
        full ? "xl:flex-row xl:items-center xl:gap-10" : ""
      } ${area.span ? spanClass[area.span] : ""}`}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100 bg-[radial-gradient(420px_circle_at_var(--x)_var(--y),rgba(var(--brand-rgb),0.10),transparent_60%)]"
      />

      <header className={`relative flex flex-col gap-4 ${full ? "xl:w-80 xl:shrink-0" : ""}`}>
        <div className="flex items-center justify-between">
          <span className="flex size-11 items-center justify-center rounded-xl border border-brand/30 bg-brand/10 text-xl text-brand shadow-[0_0_24px_-10px_rgba(var(--brand-rgb),0.25)] transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110">
            {area.icon}
          </span>
          <span className="font-mono text-xs text-muted-foreground/60">{String(index + 1).padStart(2, "0")}</span>
        </div>
        <div className="flex flex-col gap-1">
          <h2 className="text-lg font-bold">{t(area.titleKey)}</h2>
          <p className="text-sm text-muted-foreground">{t(area.descriptionKey)}</p>
        </div>
      </header>

      <div className={`relative flex flex-col gap-4 ${area.groups.length > 1 ? "sm:flex-row sm:flex-wrap sm:gap-x-8" : ""}`}>
        {area.groups.map((group, i) => (
          <div key={group.labelKey ?? i} className="flex min-w-0 flex-1 flex-col gap-2.5">
            {group.labelKey && (
              <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-brand/80">{t(group.labelKey)}</span>
            )}
            <div className="flex flex-wrap gap-1.5">
              {group.skills.map((skill) => (
                <SkillChip key={skill.nameKey ?? skill.name} skill={skill} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </motion.article>
  );
};

const MarqueeRow = ({ skills, reverse = false }: { skills: ISkill[]; reverse?: boolean }) => {
  const { t } = useTranslation();
  return (
    <div className="marquee overflow-hidden">
      <div className="marquee-track flex w-max" data-reverse={reverse}>
        {[...skills, ...skills].map((skill, i) => (
          <span key={i} aria-hidden={i >= skills.length} className="pr-3">
            <span className="flex items-center gap-2 whitespace-nowrap rounded-full border border-border bg-card/60 px-4 py-2 text-sm font-medium text-muted-foreground">
              <span className="text-brand">{skill.icon}</span>
              {skill.nameKey ? t(skill.nameKey) : skill.name}
            </span>
          </span>
        ))}
      </div>
    </div>
  );
};

const Skills = () => {
  const { t } = useTranslation();

  return (
    <section id="skills" className="flex w-full flex-col gap-10 pt-32 xl:pt-40">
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
          03 · {t("skills_eyebrow")}
        </motion.span>
        <motion.h1 variants={itemVariants} className="flex flex-wrap items-center gap-2 text-3xl font-bold md:text-5xl">
          <span>{t("skills_title_technologies")}</span>
          <span className="text-gradient-animated">{t("skills_title_tools")}</span>
        </motion.h1>
        <motion.p variants={itemVariants} className="max-w-2xl text-start text-sm text-muted-foreground md:text-lg">
          {t("skills_intro")}
        </motion.p>
      </motion.div>

      <motion.div
        className="flex flex-col gap-3"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        {marqueeSkills.map((row, i) => (
          <MarqueeRow key={i} skills={row} reverse={i % 2 === 1} />
        ))}
      </motion.div>

      <motion.div
        className="grid gap-6 md:grid-cols-2 xl:grid-cols-3"
        variants={headerVariants}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.1 }}
      >
        {skillAreas.map((area, index) => (
          <AreaCard key={area.id} area={area} index={index} />
        ))}
      </motion.div>
    </section>
  );
};

export default Skills;
