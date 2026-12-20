import { useEffect, useRef, useState, type FormEvent, type MouseEvent } from "react";
import { AnimatePresence, LayoutGroup, motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { toast } from "sonner";
import emailjs from "@emailjs/browser";
import { FaGithubAlt, FaLinkedinIn } from "react-icons/fa";
import { TbArrowUpRight, TbClockHour4, TbLoader3, TbSend, TbShieldCheck } from "react-icons/tb";
import memoji from "../assets/memoji-matheus.webp";
import { Input } from "../components/ui/input";
import { Textarea } from "../components/ui/textarea";
import { CONTACT_LIMITS, checkContactLimit, getCooldownUntil, recordContact } from "../utils/contactGuard";

const subjects = ["project", "job", "consulting", "other"] as const;
type Subject = (typeof subjects)[number];

const socials = [
  { href: "https://www.linkedin.com/in/matheus-amaral-00762b265/", label: "LinkedIn", handle: "matheus-amaral", icon: <FaLinkedinIn /> },
  { href: "https://github.com/MatheuscAmaral", label: "GitHub", handle: "MatheuscAmaral", icon: <FaGithubAlt /> },
];

const headerVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

const trackSpotlight = (event: MouseEvent<HTMLElement>) => {
  const rect = event.currentTarget.getBoundingClientRect();
  event.currentTarget.style.setProperty("--x", `${event.clientX - rect.left}px`);
  event.currentTarget.style.setProperty("--y", `${event.clientY - rect.top}px`);
};

const formatSeconds = (ms: number) => {
  const total = Math.max(0, Math.ceil(ms / 1000));
  return `${Math.floor(total / 60)}:${String(total % 60).padStart(2, "0")}`;
};

const fieldClass =
  "h-12 rounded-xl border-border bg-background/60 px-4 transition-colors focus-visible:border-brand/60 focus-visible:ring-brand/20";

const Contact = () => {
  const { t } = useTranslation();
  const [subject, setSubject] = useState<Subject>("project");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [sentName, setSentName] = useState("");
  const [cooldownUntil, setCooldownUntil] = useState(getCooldownUntil);
  const [now, setNow] = useState(Date.now);
  const [dailyLimited, setDailyLimited] = useState(false);
  const sendingRef = useRef(false);
  const startedAtRef = useRef(Date.now());
  const honeypotRef = useRef<HTMLInputElement>(null);

  const cooldownLeft = cooldownUntil - now;
  const coolingDown = cooldownLeft > 0;

  useEffect(() => {
    if (cooldownUntil <= Date.now()) return;
    const timer = setInterval(() => {
      setNow(Date.now());
      if (Date.now() >= cooldownUntil) clearInterval(timer);
    }, 1000);
    return () => clearInterval(timer);
  }, [cooldownUntil]);

  const notifyBlock = (block: NonNullable<ReturnType<typeof checkContactLimit>>) => {
    if (block.reason === "cooldown") {
      setCooldownUntil(block.retryAt);
      setNow(Date.now());
      toast.error(t("contact_limit_cooldown", { time: formatSeconds(block.retryAt - Date.now()) }));
    } else if (block.reason === "daily") {
      setDailyLimited(true);
      toast.error(t("contact_limit_daily"));
    } else if (block.reason === "duplicate") {
      toast.error(t("contact_limit_duplicate"));
    } else {
      toast.error(t("contact_limit_bot"));
    }
  };

  const sendEmail = async (event: FormEvent) => {
    event.preventDefault();
    if (sendingRef.current || coolingDown) return;

    if (honeypotRef.current?.value) {
      setSentName(name);
      setStatus("sent");
      return;
    }

    if (Date.now() - startedAtRef.current < CONTACT_LIMITS.minFillMs) {
      notifyBlock({ reason: "bot" });
      return;
    }

    const payload = { name: name.trim(), mail: email.trim(), message: message.trim() };
    if (payload.name.length < 2 || payload.message.length < 10) {
      toast.error(t("contact_validation"));
      return;
    }

    const block = checkContactLimit(payload.mail, payload.message);
    if (block) {
      notifyBlock(block);
      return;
    }

    sendingRef.current = true;
    setStatus("sending");

    try {
      const subjectLabel = t(`contact_subject_${subject}`);
      await emailjs.send(
        import.meta.env.VITE_SERVICE_ID,
        import.meta.env.VITE_TEMPLATE_ID,
        { ...payload, subject: subjectLabel, message: `[${subjectLabel}]\n\n${payload.message}` },
        { publicKey: import.meta.env.VITE_PUBLIC_KEY }
      );
      recordContact(payload.mail, payload.message);
      setCooldownUntil(getCooldownUntil());
      setNow(Date.now());
      setSentName(payload.name.split(" ")[0]);
      setName("");
      setEmail("");
      setMessage("");
      setStatus("sent");
    } catch {
      toast.error(t("contact_toast_error"));
      setStatus("idle");
    } finally {
      sendingRef.current = false;
    }
  };

  const restart = () => {
    startedAtRef.current = Date.now();
    setStatus("idle");
  };

  const sending = status === "sending";
  const remaining = CONTACT_LIMITS.messageMax - message.length;

  return (
    <section id="contact" className="flex w-full flex-col gap-10 pb-32 pt-32 xl:pt-40">
      <motion.div
        className="flex flex-col gap-6"
        variants={headerVariants}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.3 }}
      >
        <motion.span variants={itemVariants} className="w-fit font-mono text-xs uppercase tracking-[0.3em] text-brand">
          04 · {t("contact_eyebrow")}
        </motion.span>
        <motion.h1 variants={itemVariants} className="flex flex-wrap items-center gap-2 text-3xl font-bold md:text-5xl">
          <span>{t("contact_title_contact")}</span>
          <span className="text-gradient-animated">{t("contact_title_me")}</span>
        </motion.h1>
        <motion.p variants={itemVariants} className="max-w-2xl text-start text-sm text-muted-foreground md:text-lg">
          {t("contact_intro")}
        </motion.p>
      </motion.div>

      <motion.div
        className="grid gap-6 lg:grid-cols-[1fr_1.5fr]"
        variants={headerVariants}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
      >
        <motion.aside
          variants={itemVariants}
          className="relative flex flex-col gap-6 overflow-hidden rounded-2xl border border-border bg-card/40 p-6 text-start backdrop-blur-sm md:p-8"
        >
          <div aria-hidden className="pointer-events-none absolute -right-20 -top-20 size-64 rounded-full bg-brand/15 blur-3xl" />
          <div aria-hidden className="pointer-events-none absolute -bottom-24 -left-16 size-56 rounded-full bg-brand-3/10 blur-3xl" />

          <div className="relative flex items-center gap-4">
            <span className="relative">
              <img src={memoji} alt="Matheus Amaral" className="size-16 rounded-full border border-brand/30 bg-brand/10 object-cover" />
              <span className="absolute bottom-0.5 right-0.5 flex size-3.5">
                <span className="absolute inset-0 animate-ping rounded-full bg-emerald-500 opacity-60" />
                <span className="relative size-3.5 rounded-full border-2 border-background bg-emerald-500" />
              </span>
            </span>
            <div className="flex flex-col">
              <span className="font-semibold">Matheus Amaral</span>
              <span className="text-xs font-medium text-brand">{t("open_to_new_projects")}</span>
            </div>
          </div>

          <div className="relative flex flex-col gap-2">
            <h2 className="text-2xl font-bold">{t("contact_aside_title")}</h2>
            <p className="text-sm text-muted-foreground">{t("contact_aside_text")}</p>
          </div>

          <div className="relative flex flex-col gap-3">
            {socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noreferrer"
                className="group flex items-center gap-4 rounded-xl border border-border bg-background/50 p-3 transition-colors hover:border-brand/40 hover:bg-brand/5"
              >
                <span className="flex size-10 items-center justify-center rounded-lg bg-brand/10 text-lg text-brand">
                  {social.icon}
                </span>
                <span className="flex flex-1 flex-col">
                  <span className="text-sm font-semibold">{social.label}</span>
                  <span className="text-xs text-muted-foreground">{social.handle}</span>
                </span>
                <TbArrowUpRight className="size-5 text-muted-foreground transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand" />
              </a>
            ))}
          </div>

        </motion.aside>

        <motion.div
          variants={itemVariants}
          onMouseMove={trackSpotlight}
          className="group relative overflow-hidden rounded-2xl border border-border bg-card/40 p-6 text-start backdrop-blur-sm transition-colors duration-300 hover:border-brand/30 md:p-8"
        >
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100 bg-[radial-gradient(500px_circle_at_var(--x)_var(--y),rgba(var(--brand-rgb),0.08),transparent_60%)]"
          />

          <AnimatePresence mode="wait" initial={false}>
            {status === "sent" ? (
              <motion.div
                key="sent"
                className="relative flex min-h-[28rem] flex-col items-center justify-center gap-5 text-center"
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35 }}
              >
                <span className="relative flex size-20 items-center justify-center">
                  <motion.span
                    className="absolute inset-0 rounded-full bg-brand/20"
                    initial={{ scale: 0.6, opacity: 0 }}
                    animate={{ scale: [0.6, 1.5, 1.3], opacity: [0, 0.6, 0] }}
                    transition={{ duration: 1.2, ease: "easeOut" }}
                  />
                  <span className="flex size-20 items-center justify-center rounded-full bg-linear-135 from-brand via-brand-2 to-brand-3 shadow-[0_0_40px_-8px_rgba(var(--brand-rgb),0.25)]">
                    <svg viewBox="0 0 24 24" className="size-9 text-primary-foreground" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round">
                      <motion.path
                        d="M5 12.5l4.5 4.5L19 7.5"
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 0.5, delay: 0.25, ease: "easeOut" }}
                      />
                    </svg>
                  </span>
                </span>
                <div className="flex flex-col gap-2">
                  <h3 className="text-2xl font-bold">{t("contact_success_title")}</h3>
                  <p className="max-w-sm text-sm text-muted-foreground">
                    {t("contact_success_text", { name: sentName ? `, ${sentName}` : "" })}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={restart}
                  className="inline-flex items-center gap-2 rounded-xl border border-border px-4 py-2 text-sm font-semibold transition-colors hover:border-brand/40 hover:text-brand"
                >
                  {t("contact_send_another")}
                </button>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                onSubmit={sendEmail}
                className="relative flex flex-col gap-6"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25 }}
              >
                <fieldset disabled={sending} className="flex flex-col gap-6">
                  <div className="flex flex-col gap-3">
                    <span className="text-sm font-semibold">{t("contact_subject_label")}</span>
                    <LayoutGroup id="contact-subject">
                      <div className="flex flex-wrap gap-2">
                        {subjects.map((value) => {
                          const active = subject === value;
                          return (
                            <button
                              key={value}
                              type="button"
                              onClick={() => setSubject(value)}
                              aria-pressed={active}
                              className={`relative rounded-full border px-4 py-1.5 text-sm font-medium transition-colors ${
                                active ? "border-transparent text-primary-foreground" : "border-border text-muted-foreground hover:border-brand/40 hover:text-brand"
                              }`}
                            >
                              {active && (
                                <motion.span
                                  layoutId="contact-subject-pill"
                                  className="absolute inset-0 rounded-full bg-linear-135 from-brand via-brand-2 to-brand-3"
                                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                                />
                              )}
                              <span className="relative">{t(`contact_subject_${value}`)}</span>
                            </button>
                          );
                        })}
                      </div>
                    </LayoutGroup>
                  </div>

                  <div className="grid gap-5 md:grid-cols-2">
                    <label className="flex flex-col gap-2 text-sm font-semibold">
                      {t("contact_label_name")}
                      <Input
                        name="name"
                        autoComplete="name"
                        value={name}
                        onChange={(event) => setName(event.target.value)}
                        maxLength={80}
                        placeholder={t("contact_placeholder_name")}
                        className={fieldClass}
                        required
                      />
                    </label>
                    <label className="flex flex-col gap-2 text-sm font-semibold">
                      {t("contact_label_mail")}
                      <Input
                        type="email"
                        name="mail"
                        autoComplete="email"
                        value={email}
                        onChange={(event) => setEmail(event.target.value)}
                        maxLength={120}
                        placeholder={t("contact_placeholder_mail")}
                        className={fieldClass}
                        required
                      />
                    </label>
                  </div>

                  <label className="flex flex-col gap-2 text-sm font-semibold">
                    <span className="flex items-center justify-between">
                      {t("contact_label_message")}
                      <span className={`font-mono text-xs font-normal ${remaining < 100 ? "text-foreground" : "text-muted-foreground"}`}>
                        {message.length}/{CONTACT_LIMITS.messageMax}
                      </span>
                    </span>
                    <Textarea
                      name="message"
                      value={message}
                      onChange={(event) => setMessage(event.target.value)}
                      maxLength={CONTACT_LIMITS.messageMax}
                      placeholder={t("contact_placeholder_message")}
                      className={`${fieldClass} h-40 resize-none py-3`}
                      required
                    />
                  </label>

                  <input
                    ref={honeypotRef}
                    type="text"
                    name="website"
                    tabIndex={-1}
                    autoComplete="off"
                    aria-hidden
                    className="absolute -left-[9999px] size-px opacity-0"
                  />
                </fieldset>

                <div className="flex flex-col-reverse items-stretch gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <p className="flex items-center gap-2 text-xs text-muted-foreground">
                    {dailyLimited ? (
                      <>
                        <TbShieldCheck className="size-4 shrink-0 text-brand" />
                        {t("contact_protection", { count: CONTACT_LIMITS.maxPerDay })}
                      </>
                    ) : coolingDown ? (
                      <>
                        <TbClockHour4 className="size-4 text-brand" />
                        {t("contact_cooldown_hint", { time: formatSeconds(cooldownLeft) })}
                      </>
                    ) : (
                      t("contact_reply_hint")
                    )}
                  </p>

                  <motion.button
                    type="submit"
                    disabled={sending || coolingDown}
                    whileHover={sending || coolingDown ? undefined : { scale: 1.03 }}
                    whileTap={sending || coolingDown ? undefined : { scale: 0.97 }}
                    className="relative inline-flex h-12 min-w-40 items-center justify-center gap-2 overflow-hidden rounded-xl bg-linear-135 from-brand via-brand-2 to-brand-3 px-6 text-sm font-semibold text-primary-foreground shadow-[0_10px_30px_-10px_rgba(var(--brand-rgb),0.25)] transition-opacity disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    <AnimatePresence mode="wait" initial={false}>
                      <motion.span
                        key={sending ? "sending" : coolingDown ? "cooldown" : "idle"}
                        className="flex items-center gap-2"
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        transition={{ duration: 0.18 }}
                      >
                        {sending ? (
                          <>
                            <TbLoader3 className="size-5 animate-spin" />
                            {t("contact_button_sending")}
                          </>
                        ) : coolingDown ? (
                          <>
                            <TbClockHour4 className="size-5" />
                            {formatSeconds(cooldownLeft)}
                          </>
                        ) : (
                          <>
                            {t("contact_button_send")}
                            <TbSend className="size-4" />
                          </>
                        )}
                      </motion.span>
                    </AnimatePresence>
                  </motion.button>
                </div>
              </motion.form>
            )}
          </AnimatePresence>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Contact;
