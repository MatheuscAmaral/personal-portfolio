import { ArrowDown } from "lucide-react";
import { FaPaperPlane } from "react-icons/fa";
import { Button } from "../components/ui/button";
import { motion } from "framer-motion";
import { HeroBackground, TypeWritter } from "../components";
import { useSectionNavigation } from "../hooks";
import { useTranslation } from "react-i18next";
import memoji from "../assets/memoji-matheus.webp";

const containerVariants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.3,
      delayChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const avatarVariants = {
  hidden: { opacity: 0, scale: 0.85 },
  show: { opacity: 1, scale: 1, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } },
};

const Home = () => {
  const { t } = useTranslation();
  const navigate = useSectionNavigation();

  return (
    <motion.section
      id="home"
      className="relative isolate grid h-screen items-center gap-10 pt-16 lg:grid-cols-[1.35fr_1fr]"
      variants={containerVariants}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.2 }}
    >
      <HeroBackground />

      <div className="flex flex-col gap-6">
        <motion.div className="flex items-center gap-3" variants={itemVariants}>
          <img
            src={memoji}
            alt=""
            className="size-12 rounded-full bg-hero/10 ring-2 ring-hero/40 object-cover object-top lg:hidden"
          />
          <span className="inline-flex items-center gap-2 rounded-full border border-hero/30 bg-hero/10 px-3 py-1.5 backdrop-blur-sm">
            <span className="relative flex size-2.5">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-500 opacity-75" />
              <span className="relative inline-flex size-2.5 rounded-full bg-emerald-500" />
            </span>
            <p className="text-sm font-semibold text-hero">{t('open_to_new_projects')}</p>
          </span>
        </motion.div>

        <TypeWritter
          template={t('typewriter_template')}
          words={[
            t('typewriter_word_scalable'),
            t('typewriter_word_secure'),
            t('typewriter_word_intelligent'),
            t('typewriter_word_sustainable'),
          ]}
        />

        <motion.p
          className="max-w-xl text-sm md:text-lg text-start text-muted-foreground"
          variants={itemVariants}
        >
          {t('intro_paragraph_1')} <span className="text-hero">{t('intro_role')}</span> {t('intro_paragraph_2')}
        </motion.p>

        <motion.div className="flex flex-wrap items-center gap-5" variants={itemVariants}>
          <Button
            asChild
            className="p-5 text-white bg-linear-135 from-hero via-hero-2 to-hero shadow-[0_8px_30px_-10px_var(--hero)] hover:shadow-[0_10px_40px_-8px_var(--hero)] hover:-translate-y-0.5"
          >
            <a href="#contact" onClick={(event) => navigate("contact", event)} className="flex items-center gap-3">
              <p>{t('get_in_touch')}</p>
              <FaPaperPlane />
            </a>
          </Button>
          <Button
            asChild
            className="border hover:border-hero hover:text-hero bg-transparent hover:bg-hero/10 text-foreground p-5"
          >
            <a href="#projects" onClick={(event) => navigate("projects", event)} className="flex items-center gap-3">
              <p>{t('my_work')}</p>
              <ArrowDown />
            </a>
          </Button>
        </motion.div>
      </div>

      <motion.div
        className="relative hidden aspect-square w-full max-w-sm justify-self-center lg:block"
        variants={avatarVariants}
      >
        <div className="absolute inset-[8%] rounded-full bg-linear-135 from-hero via-hero-2 to-hero-3 opacity-25 blur-3xl" />
        <motion.div
          className="absolute inset-[6%] rounded-full border border-dashed border-hero/40"
          animate={{ rotate: 360 }}
          transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
        >
          <span className="absolute -top-1.5 left-1/2 size-3 -translate-x-1/2 rounded-full bg-hero shadow-[0_0_12px_var(--hero)]" />
        </motion.div>
        <div className="absolute inset-[14%] rounded-full border border-hero/20 bg-hero/5" />
        <motion.img
          src={memoji}
          alt="Matheus Amaral"
          className="relative z-10 size-full object-contain drop-shadow-[0_20px_40px_rgba(0,0,0,0.35)]"
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        />
      </motion.div>
    </motion.section>
  );
};

export default Home;
