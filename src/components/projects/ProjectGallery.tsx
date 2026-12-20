import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { IProjectImage } from "../../interfaces";

interface ProjectGalleryProps {
  images: IProjectImage[];
  title: string;
  autoPlay?: boolean;
  fill?: boolean;
}

const ProjectGallery = ({ images, title, autoPlay = true, fill = false }: ProjectGalleryProps) => {
  const { t } = useTranslation();
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (!autoPlay || paused || images.length < 2) return;
    const timer = setTimeout(() => setIndex((i) => (i + 1) % images.length), 5000);
    return () => clearTimeout(timer);
  }, [index, paused, autoPlay, images.length]);

  const current = images[index];

  return (
    <div
      className={`flex flex-col gap-3 ${fill ? "h-full" : ""}`}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div
        className={`flex flex-col overflow-hidden rounded-xl border border-border bg-card shadow-[0_30px_60px_-30px_rgba(0,0,0,0.6)] ${
          fill ? "min-h-0 flex-1" : ""
        }`}
      >
        <div className="flex items-center gap-2 border-b border-border px-3 py-2">
          <span className="size-2.5 rounded-full bg-muted-foreground/30" />
          <span className="size-2.5 rounded-full bg-muted-foreground/30" />
          <span className="size-2.5 rounded-full bg-muted-foreground/30" />
          <span className="ml-2 flex-1 truncate rounded-md bg-muted px-3 py-0.5 text-center text-[11px] text-muted-foreground">
            {title}
          </span>
        </div>

        <div className={`relative overflow-hidden bg-muted ${fill ? "min-h-0 flex-1" : "aspect-[16/9]"}`}>
          <AnimatePresence initial={false} mode="popLayout">
            <motion.img
              key={current.src}
              src={current.src}
              alt={t(current.captionKey)}
              className={`absolute inset-0 size-full object-cover ${fill ? "object-left-top" : "object-top"}`}
              initial={{ opacity: 0, scale: 1.04 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              loading="lazy"
            />
          </AnimatePresence>

          {images.length > 1 && autoPlay && (
            <div className="absolute inset-x-0 bottom-0 h-0.5 bg-black/20">
              <motion.div
                key={`${index}-${paused}`}
                className="h-full origin-left bg-brand"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: paused ? 0 : 1 }}
                transition={{ duration: paused ? 0 : 5, ease: "linear" }}
              />
            </div>
          )}
        </div>
      </div>

      {images.length > 1 && (
        <div className="flex min-w-0 items-center justify-between gap-4">
          <div className="flex min-w-0 gap-2">
            {images.map((image, i) => (
              <button
                key={image.src}
                type="button"
                onClick={() => setIndex(i)}
                aria-label={t(image.captionKey)}
                className={`relative aspect-[8/5] w-16 min-w-0 shrink overflow-hidden rounded-md border transition-all ${
                  i === index ? "border-brand ring-2 ring-brand/30" : "border-border opacity-50 hover:opacity-100"
                }`}
              >
                <img src={image.src} alt="" className="size-full object-cover object-top" loading="lazy" />
              </button>
            ))}
          </div>
          <AnimatePresence mode="wait">
            <motion.p
              key={current.captionKey}
              className="truncate text-right text-xs text-muted-foreground"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.25 }}
            >
              {t(current.captionKey)}
            </motion.p>
          </AnimatePresence>
        </div>
      )}
    </div>
  );
};

export default ProjectGallery;
