import { type CSSProperties, type MouseEvent, type ReactNode, useRef, useState } from "react";
import { AnimatePresence, LayoutGroup, motion, useScroll, useSpring } from "framer-motion";
import { useTranslation } from "react-i18next";
import type { TFunction } from "i18next";
import { TbBriefcase, TbCalendarEvent, TbChevronDown, TbMapPin, TbSchool } from "react-icons/tb";
import { journey } from "../data";
import { IJourneyDetails, IJourneyEntry, IJourneyRole, JourneyKind } from "../interfaces";

const headerVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

const tabs: { kind: JourneyKind; icon: ReactNode }[] = [
  { kind: "experience", icon: <TbBriefcase /> },
  { kind: "education", icon: <TbSchool /> },
];

const toDate = (value: string) => {
  const [year, month] = value.split("-").map(Number);
  return new Date(year, month - 1, 1);
};

const isOngoing = (end?: string) => !end || toDate(end) > new Date();

const monthsBetween = (start: string, end?: string) => {
  const from = toDate(start);
  const to = end && !isOngoing(end) ? toDate(end) : new Date();
  return (to.getFullYear() - from.getFullYear()) * 12 + to.getMonth() - from.getMonth() + 1;
};

const formatDuration = (months: number, t: TFunction) => {
  const years = Math.floor(months / 12);
  const rest = months % 12;
  return [years && t("journey_years", { count: years }), rest && t("journey_months", { count: rest })]
    .filter(Boolean)
    .join(" ");
};

const formatMonth = (value: string, language: string) => {
  const parts = new Intl.DateTimeFormat(language, { month: "short", year: "numeric" }).formatToParts(toDate(value));
  const month = parts.find((part) => part.type === "month")?.value.replace(".", "") ?? "";
  const year = parts.find((part) => part.type === "year")?.value ?? "";
  return `${month} ${year}`;
};

const entrySpan = (entry: IJourneyEntry) => {
  const starts = entry.roles.map((role) => role.start).sort();
  const ends = entry.roles.map((role) => role.end);
  const end = ends.includes(undefined) ? undefined : (ends as string[]).sort().at(-1);
  return { start: starts[0], end };
};

const trackSpotlight = (event: MouseEvent<HTMLElement>) => {
  const rect = event.currentTarget.getBoundingClientRect();
  event.currentTarget.style.setProperty("--x", `${event.clientX - rect.left}px`);
  event.currentTarget.style.setProperty("--y", `${event.clientY - rect.top}px`);
};

const skillLabel = (skill: string, t: TFunction) => (skill.startsWith("journey_skill_") ? t(skill) : skill);

const RoleDetails = ({ summary, details }: { summary: string; details: IJourneyDetails }) => {
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);

  return (
    <div className="flex flex-col gap-2 text-sm text-muted-foreground">
      <AnimatePresence initial={false} mode="wait">
        {open ? (
          <motion.div
            key="details"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div className="flex flex-col gap-3">
              {details.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
              {details.heading && (
                <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-(--accent)">{details.heading}</span>
              )}
              {details.items && (
                <ul className="flex flex-col gap-1.5">
                  {details.items.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span aria-hidden className="mt-[0.45rem] size-1.5 shrink-0 rounded-full bg-(--accent)" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              )}
              {details.outro && <p>{details.outro}</p>}
            </div>
          </motion.div>
        ) : (
          <motion.p
            key="summary"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            {summary}
          </motion.p>
        )}
      </AnimatePresence>
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
        className="inline-flex w-fit items-center gap-1 text-xs font-semibold text-(--accent) transition-opacity hover:opacity-80"
      >
        {t(open ? "journey_see_less" : "journey_see_more")}
        <TbChevronDown className={`transition-transform duration-300 ${open ? "rotate-180" : ""}`} />
      </button>
    </div>
  );
};

const Role = ({ role, nested, latest }: { role: IJourneyRole; nested: boolean; latest: boolean }) => {
  const { t, i18n } = useTranslation();
  const ongoing = isOngoing(role.end);
  const period = `${formatMonth(role.start, i18n.language)} - ${
    role.end ? formatMonth(role.end, i18n.language) : t("journey_present")
  }`;

  return (
    <motion.li variants={itemVariants} className="relative flex flex-col gap-1.5">
      {nested && (
        <span
          aria-hidden
          className={`absolute -left-[1.72rem] top-1.5 size-3 rounded-full border-2 border-(--accent) ring-4 ring-card ${
            latest ? "bg-(--accent)" : "bg-card"
          }`}
        />
      )}
      <h3 className="font-semibold leading-snug">{t(role.titleKey)}</h3>
      <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-muted-foreground">
        <span>{period}</span>
        {role.end && ongoing && <span className="text-(--accent)">({t("journey_expected")})</span>}
        {!(role.end && ongoing) && (
          <>
            <span aria-hidden>·</span>
            <span>{formatDuration(monthsBetween(role.start, role.end), t)}</span>
          </>
        )}
        <span aria-hidden>·</span>
        <span>{t(role.typeKey)}</span>
      </p>
      {role.detailsKey ? (
        <RoleDetails summary={t(role.descriptionKey)} details={t(role.detailsKey, { returnObjects: true }) as IJourneyDetails} />
      ) : (
        <p className="text-sm text-muted-foreground">{t(role.descriptionKey)}</p>
      )}
    </motion.li>
  );
};

const TimelineItem = ({ entry, index }: { entry: IJourneyEntry; index: number }) => {
  const { t } = useTranslation();
  const cardOnRight = index % 2 === 0;
  const { start, end } = entrySpan(entry);
  const ongoing = isOngoing(end);
  const nested = entry.roles.length > 1;
  const endYear = end && !(ongoing && entry.kind === "experience") ? toDate(end).getFullYear() : t("journey_now");
  const startYear = toDate(start).getFullYear();

  return (
    <li
      style={{ "--accent": entry.accent } as CSSProperties}
      className="relative grid grid-cols-[3rem_minmax(0,1fr)] gap-x-4 gap-y-3 md:grid-cols-[minmax(0,1fr)_4rem_minmax(0,1fr)] md:gap-x-8"
    >
      <div className="col-start-1 row-span-2 row-start-1 flex justify-center md:col-start-2 md:row-span-1">
        <motion.span
          initial={{ scale: 0.4, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true, amount: 0.8 }}
          transition={{ type: "spring", stiffness: 260, damping: 18 }}
          className="relative z-10 flex size-12 items-center justify-center rounded-full border border-(--accent)/50 bg-background text-xl text-(--accent) shadow-[0_0_0_6px_var(--background),0_0_30px_-6px_var(--accent)] md:size-14 md:text-2xl"
        >
          {ongoing && (
            <span className="absolute inset-0 animate-ping rounded-full border border-(--accent)/40 [animation-duration:2.5s]" />
          )}
          {entry.icon}
        </motion.span>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.8 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className={`col-start-2 row-start-1 flex flex-col gap-1 self-center md:pt-1 md:self-start ${
          cardOnRight ? "md:col-start-1 md:items-end md:text-end" : "md:col-start-3"
        }`}
      >
        <span className="font-mono text-sm font-semibold text-(--accent) md:font-sans md:text-4xl md:font-bold md:tracking-tight lg:text-5xl">
          {startYear} - {endYear}
        </span>
        <span className="hidden text-sm text-muted-foreground md:block">
          {entry.kind === "experience"
            ? `${formatDuration(monthsBetween(start, end), t)}${nested ? ` · ${t("journey_roles_count", { count: entry.roles.length })}` : ""}`
            : t(entry.roles[0].typeKey)}
        </span>
      </motion.div>

      <motion.article
        initial={{ opacity: 0, x: cardOnRight ? 32 : -32 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        onMouseMove={trackSpotlight}
        className={`group relative col-start-2 row-start-2 overflow-hidden rounded-2xl border border-border bg-card/40 p-5 text-start backdrop-blur-sm transition-colors duration-300 hover:border-(--accent)/40 md:row-start-1 md:p-6 ${
          cardOnRight ? "md:col-start-3" : "md:col-start-1"
        }`}
      >
        <div aria-hidden className="absolute inset-x-0 top-0 h-0.5 bg-linear-to-r from-(--accent) via-(--accent)/40 to-transparent" />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100 bg-[radial-gradient(420px_circle_at_var(--x)_var(--y),color-mix(in_srgb,var(--accent)_12%,transparent),transparent_60%)]"
        />

        <header className="relative flex flex-col gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="text-lg font-bold">{entry.organization}</h2>
            {ongoing && (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 text-[11px] font-semibold text-emerald-500">
                <span className="size-1.5 rounded-full bg-emerald-500" />
                {entry.kind === "experience" ? t("journey_current") : t("journey_in_progress")}
              </span>
            )}
          </div>
          <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground">
            <span className="inline-flex items-center gap-1">
              <TbMapPin className="text-(--accent)" />
              {entry.location}
              {entry.modeKey && ` · ${t(entry.modeKey)}`}
            </span>
            {nested && (
              <span className="inline-flex items-center gap-1">
                <TbCalendarEvent className="text-(--accent)" />
                {formatDuration(monthsBetween(start, end), t)}
              </span>
            )}
          </p>
        </header>

        <motion.ol
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          variants={headerVariants}
          className={`relative mt-5 flex flex-col gap-5 ${nested ? "ms-1.5 border-s border-(--accent)/25 ps-5" : ""}`}
        >
          {entry.roles.map((role, i) => (
            <Role key={role.titleKey} role={role} nested={nested} latest={i === 0} />
          ))}
        </motion.ol>

        <div className="relative mt-5 flex flex-wrap gap-1.5">
          {entry.skills.map((skill) => (
            <span
              key={skill}
              className="rounded-md border border-(--accent)/20 bg-(--accent)/5 px-2 py-1 text-xs text-muted-foreground transition-colors group-hover:text-foreground"
            >
              {skillLabel(skill, t)}
            </span>
          ))}
        </div>
      </motion.article>
    </li>
  );
};

const Journey = () => {
  const { t } = useTranslation();
  const [tab, setTab] = useState<JourneyKind>("experience");
  const timelineRef = useRef<HTMLDivElement>(null);
  const entries = journey.filter((entry) => entry.kind === tab);

  const { scrollYProgress } = useScroll({ target: timelineRef, offset: ["start 75%", "end 60%"] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });

  return (
    <section id="journey" className="flex w-full flex-col gap-12 pt-32 xl:pt-40">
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
          04 · {t("journey_eyebrow")}
        </motion.span>
        <motion.h1 variants={itemVariants} className="flex flex-wrap items-center gap-2 text-3xl font-bold md:text-5xl">
          <span>{t("journey_title_1")}</span>
          <span className="text-gradient-animated">{t("journey_title_2")}</span>
        </motion.h1>
        <motion.p variants={itemVariants} className="max-w-2xl text-start text-sm text-muted-foreground md:text-lg">
          {t("journey_intro")}
        </motion.p>

        <motion.div variants={itemVariants}>
          <LayoutGroup id="journey-tabs">
            <div role="tablist" className="flex w-fit gap-1 rounded-xl border border-border bg-card/40 p-1 backdrop-blur-sm">
              {tabs.map(({ kind, icon }) => {
                const active = tab === kind;
                return (
                  <button
                    key={kind}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setTab(kind)}
                    className={`relative rounded-lg px-3.5 py-1.5 text-sm font-semibold transition-colors ${
                      active ? "text-primary-foreground" : "text-muted-foreground hover:text-brand"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="journey-tab-pill"
                        className="absolute inset-0 rounded-lg bg-linear-135 from-brand via-brand-2 to-brand-3"
                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      />
                    )}
                    <span className="relative flex items-center gap-1.5">
                      {icon}
                      {t(`journey_tab_${kind}`)}
                      <span className={`text-xs ${active ? "opacity-80" : "opacity-50"}`}>
                        {journey.filter((entry) => entry.kind === kind).length}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>
          </LayoutGroup>
        </motion.div>
      </motion.div>

      <div ref={timelineRef} className="relative">
        <div aria-hidden className="absolute top-6 bottom-6 left-6 w-px -translate-x-1/2 bg-border md:left-1/2 md:top-7 md:bottom-7" />
        <motion.div
          aria-hidden
          style={{
            scaleY: progress,
            backgroundImage: `linear-gradient(to bottom, ${entries.map((entry) => entry.accent).join(", ")}, transparent)`,
          }}
          className="absolute top-6 bottom-6 left-6 w-0.5 origin-top -translate-x-1/2 rounded-full md:left-1/2 md:top-7 md:bottom-7"
        />

        <AnimatePresence mode="wait">
          <motion.ol
            key={tab}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="relative flex flex-col gap-12 md:gap-20"
          >
            {entries.map((entry, index) => (
              <TimelineItem key={entry.id} entry={entry} index={index} />
            ))}
          </motion.ol>
        </AnimatePresence>
      </div>
    </section>
  );
};

export default Journey;
