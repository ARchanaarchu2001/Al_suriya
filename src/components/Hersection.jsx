import React, { useEffect, useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { motion, AnimatePresence } from "framer-motion";

const TEAL = "#088F8F";

export default function HeroSection() {
  const { t, i18n } = useTranslation();
  const dir = i18n.dir();
  const isRTL = dir === "rtl";

  const hero = t("hero", { returnObjects: true }) || {};

  const slides = useMemo(() => {
    const raw = hero?.slides;
    if (!Array.isArray(raw)) return [];
    return raw.slice(0, 4).map((s, idx) => ({
      id: s.id || `slide-${idx}`,
      title: s.title || "",
      cta: s.cta || "",
      ctaLink: s.ctaLink || "#",
      image: s.image || "/assets/hero-1.jpg",
    }));
  }, [hero]);

  const [currentSlide, setCurrentSlide] = useState(0);
  const [direction, setDirection] = useState(0);
  const [isAutoPlay, setIsAutoPlay] = useState(true);

  useEffect(() => {
    if (slides.length !== 4 || !isAutoPlay) return;
    const timer = setInterval(() => {
      setDirection(1);
      setCurrentSlide((p) => (p + 1) % 4);
    }, 5000);
    return () => clearInterval(timer);
  }, [slides.length, isAutoPlay]);

  if (slides.length < 1) return null;

  const current = slides[currentSlide];

  const goToSlide = (index) => {
    if (index === currentSlide) return;
    setDirection(index > currentSlide ? 1 : -1);
    setCurrentSlide(index);
    setIsAutoPlay(false);
    setTimeout(() => setIsAutoPlay(true), 10000);
  };

  const slideVariants = {
    enter: (direction) => ({
      x: direction > 0 ? 1000 : -1000,
      opacity: 0,
      scale: 0.95,
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1,
      scale: 1,
    },
    exit: (direction) => ({
      zIndex: 0,
      x: direction < 0 ? 1000 : -1000,
      opacity: 0,
      scale: 0.95,
    }),
  };

  const contentVariants = {
    enter: { opacity: 0, y: 40 },
    center: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -30 },
  };

  return (
    <section
      id="home"
      dir={dir}
      className="relative min-h-[85vh] sm:min-h-screen overflow-hidden bg-black"
    >
      {/* Background Image Slider */}
      <div className="absolute inset-0">
        <AnimatePresence initial={false} custom={direction}>
          <motion.div
            key={currentSlide}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{
              x: { type: "spring", stiffness: 250, damping: 30 },
              opacity: { duration: 0.45 },
              scale: { duration: 0.45 },
            }}
            className="absolute inset-0"
          >
            {/* Ken Burns */}
            <motion.div
              className="absolute inset-0 bg-cover bg-center bg-no-repeat"
              style={{ backgroundImage: `url(${current.image})` }}
              animate={{ scale: [1, 1.1] }}
              transition={{ duration: 20, ease: "linear" }}
            />
          </motion.div>
        </AnimatePresence>

        {/* Overlay */}
        <div className="absolute inset-0 bg-black/60" />

        {/* Teal glow */}
        <motion.div
          className="absolute inset-0"
          style={{
            background: `radial-gradient(800px 500px at ${
              isRTL ? "80%" : "20%"
            } 30%, ${TEAL}40 0%, transparent 70%)`,
          }}
          animate={{ opacity: [0.3, 0.55, 0.3] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        />

        {/* Animated sweep */}
        <motion.div
          className="absolute inset-0"
          style={{
            background: `linear-gradient(90deg, transparent 0%, ${TEAL}20 50%, transparent 100%)`,
          }}
          animate={{ x: ["-100%", "200%"] }}
          transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
        />
      </div>

      {/* Main Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 min-h-[85vh] sm:min-h-screen flex items-center">
        <div className="w-full grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12 items-center">
          {/* Left Content */}
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={`content-${currentSlide}`}
              custom={direction}
              variants={contentVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className={[
                "space-y-7 sm:space-y-8",
                "text-center lg:text-left",
                isRTL ? "lg:text-right" : "",
              ].join(" ")}
            >
              {/* Title */}
              <motion.h1
  className={[
    "mx-auto lg:mx-0 max-w-3xl",
    // ✅ MOBILE = brand color, SM+ = white
    "text-[clamp(2rem,8vw,3.2rem)] sm:text-4xl md:text-6xl lg:text-7xl",
    "font-black leading-[1.1] px-1",
    "text-[#088F8F] sm:text-white",
  ].join(" ")}
  style={{
    textShadow: `0 0 30px rgba(8,143,143,0.55), 0 4px 18px rgba(0,0,0,0.45)`,
  }}
>
  {current.title.split(" ").map((word, idx) => (
    <motion.span
      key={idx}
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: idx * 0.08, duration: 0.45 }}
      className="inline-block mr-2 sm:mr-3"
    >
      {word}
    </motion.span>
  ))}
</motion.h1>


              {/* Progress Dots */}
              {slides.length === 4 && (
               <motion.div className="hidden sm:flex items-center justify-center lg:justify-start gap-3">

                  {slides.map((_, idx) => (
                    <motion.button
                      key={idx}
                      onClick={() => goToSlide(idx)}
                      className="relative"
                      whileHover={{ scale: 1.15 }}
                      whileTap={{ scale: 0.95 }}
                      aria-label={`Go to slide ${idx + 1}`}
                    >
                      {/* Outer ring */}
                      {idx === currentSlide && (
                        <motion.div
                          className="absolute rounded-full"
                          style={{
                            border: `2px solid ${TEAL}`,
                            width: 22,
                            height: 22,
                            left: "50%",
                            top: "50%",
                            x: "-50%",
                            y: "-50%",
                          }}
                          animate={{
                            scale: [1, 1.25, 1],
                            opacity: [0.85, 0.35, 0.85],
                          }}
                          transition={{ duration: 2, repeat: Infinity }}
                        />
                      )}

                      {/* Dot */}
                      <motion.div
                        className="relative rounded-full"
                        style={{
                          width: idx === currentSlide ? 12 : 8,
                          height: idx === currentSlide ? 12 : 8,
                          backgroundColor:
                            idx === currentSlide ? TEAL : "#ffffff70",
                          boxShadow:
                            idx === currentSlide ? `0 0 20px ${TEAL}` : "none",
                        }}
                      />
                    </motion.button>
                  ))}
                </motion.div>
              )}
            </motion.div>
          </AnimatePresence>

          {/* Right Decorative (hidden on mobile) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.35 }}
            className="hidden lg:block relative"
          >
            <div className="relative w-full aspect-square max-w-lg mx-auto" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
