import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { ITypeWritter } from "../interfaces";

const TypeWritter = ({
  template,
  words,
  typingSpeed = 150,
  deletingSpeed = 100,
  pauseDuration = 2000,
}: ITypeWritter) => {
  const [prefix, suffix = ""] = template.split("{word}");
  const glued = suffix.match(/^\S*/)?.[0] ?? "";
  const rest = suffix.slice(glued.length);
  const [wordIndex, setWordIndex] = useState(0);
  const [displayWord, setDisplayWord] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    let timeout: NodeJS.Timeout;
    const current = words[wordIndex];

    if (!isDeleting && displayWord === current) {
      timeout = setTimeout(() => setIsDeleting(true), pauseDuration);
    } else if (isDeleting && displayWord === "") {
      setIsDeleting(false);
      setWordIndex((prev) => (prev + 1) % words.length);
      timeout = setTimeout(() => {}, typingSpeed);
    } else {
      const delta = isDeleting ? -1 : 1;
      const speed = isDeleting ? deletingSpeed : typingSpeed;
      timeout = setTimeout(() => {
        setDisplayWord(current.substring(0, displayWord.length + delta));
      }, speed);
    }

    return () => clearTimeout(timeout);
  }, [displayWord, isDeleting, words, wordIndex, typingSpeed, deletingSpeed, pauseDuration]);

  return (
    <motion.h1
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3, duration: 0.6, ease: "easeOut" }}
      className="w-full font-semibold text-[1.625rem] sm:text-3xl md:text-5xl lg:text-4xl xl:text-5xl leading-tight"
    >
      {prefix}
      <span className="inline-grid align-bottom font-bold whitespace-nowrap">
        {words.map((word) => (
          <span key={word} aria-hidden className="invisible col-start-1 row-start-1 pr-1">
            {word}
            {glued}
          </span>
        ))}
        <span className="col-start-1 row-start-1">
          <span className="relative inline-block pr-1">
            <span className="text-gradient-hero">{displayWord}</span>
            <span className="gradient-hero absolute inset-x-0 bottom-0 h-0.5" />
            <motion.span
              className="absolute right-0 bottom-0 w-[2px] h-full bg-hero-2"
              initial={{ opacity: 0 }}
              animate={{ opacity: [0, 1, 0] }}
              transition={{ repeat: Infinity, duration: 1 }}
            />
          </span>
          <span className="font-semibold">{glued}</span>
        </span>
      </span>
      {rest}
    </motion.h1>
  );
};

export default TypeWritter;