import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { IProjectImage } from "../../interfaces";

interface PhoneGalleryProps {
  images: IProjectImage[];
  autoPlay?: boolean;
  fill?: boolean;
}

const slots = {
  "-1": { x: "-62%", scale: 0.78, rotate: -8, opacity: 0.55, zIndex: 1 },
  "0": { x: "0%", scale: 1, rotate: 0, opacity: 1, zIndex: 3 },
  "1": { x: "62%", scale: 0.78, rotate: 8, opacity: 0.55, zIndex: 1 },
} as const;

const PhoneGallery = ({ images, autoPlay = true, fill = false }: PhoneGalleryProps) => {
  const { t } = useTranslation();
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const total = images.length;

  useEffect(() => {
    if (!autoPlay || paused || total < 2) return;
    const timer = setTimeout(() => setIndex((i) => (i + 1) % total), 4000);
    return () => clearTimeout(timer);
  }, [index, paused, autoPlay, total]);

  const offsetOf = (i: number) => {
    const raw = (i - index + total) % total;
    if (raw === 0) return 0;
    if (raw === 1) return 1;
    if (raw === total - 1) return -1;
    return null;
  };

  return (
    <div
      className={`relative flex flex-col gap-4 overflow-hidden rounded-xl border border-border bg-card bg-[radial-gradient(circle_at_center,rgba(var(--brand-rgb),0.14),transparent_70%)] px-4 pb-4 pt-6 ${
        fill ? "h-full" : ""
      }`}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div
        aria-hidden
        className="absolute inset-0 opacity-40 [background-image:radial-gradient(var(--border)_1px,transparent_1px)] [background-size:14px_14px]"
      />

      <div className={`relative mx-auto w-full ${fill ? "min-h-0 flex-1" : "aspect-[4/3] max-w-md"}`}>
        {images.map((image, i) => {
          const offset = offsetOf(i);
          if (offset === null) return null;
          const slot = slots[String(offset) as keyof typeof slots];

          return (
            <div key={image.src} className="pointer-events-none absolute inset-0 flex justify-center">
              <motion.button
                type="button"
                onClick={() => setIndex(i)}
                aria-label={t(image.captionKey)}
                className="pointer-events-auto relative aspect-[9/19] h-full cursor-pointer"
                initial={false}
                animate={slot}
                transition={{ type: "spring", stiffness: 220, damping: 26 }}
              >
                <span className="block size-full overflow-hidden rounded-[1.4rem] border-[5px] border-neutral-900 bg-neutral-900 shadow-[0_25px_50px_-20px_rgba(0,0,0,0.7)] ring-1 ring-white/10">
                  <img src={image.src} alt="" className="size-full rounded-[1rem] object-cover object-top" loading="lazy" />
                </span>
              </motion.button>
            </div>
          );
        })}
      </div>

      <div className="relative flex min-w-0 items-center justify-between gap-4">
        <div className="flex shrink-0 gap-1.5">
          {images.map((image, i) => (
            <button
              key={image.src}
              type="button"
              onClick={() => setIndex(i)}
              aria-label={t(image.captionKey)}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                i === index ? "w-6 bg-brand" : "w-1.5 bg-muted-foreground/40 hover:bg-muted-foreground"
              }`}
            />
          ))}
        </div>
        <AnimatePresence mode="wait">
          <motion.p
            key={images[index].captionKey}
            className="truncate text-right text-xs text-muted-foreground"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.25 }}
          >
            {t(images[index].captionKey)}
          </motion.p>
        </AnimatePresence>
      </div>
    </div>
  );
};

export default PhoneGallery;
