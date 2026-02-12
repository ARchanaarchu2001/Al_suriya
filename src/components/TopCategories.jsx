import React, { useMemo } from "react";
import { useTranslation } from "react-i18next";
import { motion, useReducedMotion } from "framer-motion";

const TEAL = "#088F8F";
const TEAL_LIGHT = "#0ACDCD";

export default function TrendingCategoriesAnimated() {
  const { t, i18n } = useTranslation();
  const dir = i18n.dir();
  const isRTL = dir === "rtl";
  const reduceMotion = useReducedMotion();

  const categories = t("topCategories.items", { returnObjects: true }) || [];

  /* ✅ Viewport Stagger Controller (Grid) */
  const gridVariants = {
    hidden: {},
    show: {
      transition: {
        staggerChildren: reduceMotion ? 0.03 : 0.12,
        delayChildren: reduceMotion ? 0.02 : 0.06,
      },
    },
  };

  /* ✅ Each card entrance animation */
  const itemVariants = {
    hidden: reduceMotion
      ? { opacity: 0 }
      : { opacity: 0, y: 26, scale: 0.95, filter: "blur(10px)" },
    show: reduceMotion
      ? { opacity: 1, transition: { duration: 0.2 } }
      : {
          opacity: 1,
          y: 0,
          scale: 1,
          filter: "blur(0px)",
          transition: {
            duration: 0.75,
            ease: [0.16, 1, 0.3, 1],
          },
        },
  };

  const clamp = (v, min, max) => Math.min(Math.max(v, min), max);

  const calcTilt = (e, rect) => {
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const px = x / rect.width;
    const py = y / rect.height;

    const rotateY = (px - 0.5) * 14;
    const rotateX = -(py - 0.5) * 14;

    return {
      rotateX: clamp(rotateX, -10, 10),
      rotateY: clamp(rotateY, -10, 10),
    };
  };

  // ✅ On touch devices, disable mouse-tilt (prevents weird jumps on mobile)
  const isTouch =
    typeof window !== "undefined" &&
    (navigator.maxTouchPoints > 0 || "ontouchstart" in window);

  return (
    <section
      dir={dir}
      className="relative w-full overflow-hidden bg-gray-50 py-14 sm:py-20 lg:py-24"
    >
      {/* Floating Orb (responsive size/position) */}
      <motion.div
        className="absolute -bottom-24 right-[-90px] sm:bottom-10 sm:right-6 lg:bottom-20 lg:right-10
                   w-[260px] h-[260px] sm:w-[360px] sm:h-[360px] lg:w-96 lg:h-96
                   rounded-full blur-3xl opacity-15"
        style={{ background: TEAL_LIGHT }}
        animate={
          reduceMotion
            ? {}
            : { x: [0, -30, 0], y: [0, -50, 0], scale: [1.05, 1, 1.05] }
        }
        transition={
          reduceMotion
            ? { duration: 0 }
            : { duration: 10, repeat: Infinity, ease: "easeInOut" }
        }
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header (responsive) */}
        <div className="text-center mb-10 sm:mb-14 lg:mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 0.7 }}
            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black mb-4 sm:mb-6
                       bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 bg-clip-text text-transparent"
          >
            {t("topCategories.title")}
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 0.6, delay: 0.05 }}
            className="text-gray-600 text-base sm:text-lg max-w-2xl mx-auto"
          >
            {t("topCategories.subtitle")}
          </motion.p>
        </div>

        {/* ✅ Responsive Categories Grid
            - mobile: 1
            - sm: 2
            - lg: 3
            - xl: 5 (your original)
        */}
        <motion.div
          variants={gridVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.18 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5 sm:gap-6"
        >
          {categories.map((cat, index) => (
            <motion.div
              key={cat.id || index}
              variants={itemVariants}
              className="group relative will-change-transform"
            >
              <motion.button
                className="relative w-full h-full [perspective:1200px]"
                whileTap={{ scale: 0.98 }}
                onClick={() => {
                  if (cat.link) window.location.href = cat.link;
                }}
              >
                <motion.div
                  className="relative rounded-3xl overflow-hidden bg-white shadow-xl"
                  style={{ transformStyle: "preserve-3d" }}
                  // ✅ Responsive height
                  // mobile: shorter
                  // desktop: tall
                  onMouseMove={(e) => {
                    if (reduceMotion || isTouch) return;
                    const rect = e.currentTarget.getBoundingClientRect();
                    const { rotateX, rotateY } = calcTilt(e, rect);
                    e.currentTarget.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
                  }}
                  onMouseLeave={(e) => {
                    if (reduceMotion || isTouch) return;
                    e.currentTarget.style.transform = `rotateX(0deg) rotateY(0deg)`;
                  }}
                  whileHover={
                    reduceMotion
                      ? {}
                      : { y: -8, boxShadow: "0 30px 70px rgba(0,0,0,0.18)" }
                  }
                  transition={{ type: "spring", stiffness: 140, damping: 18 }}
                >
                  <div className="relative h-[320px] sm:h-[360px] lg:h-[400px] xl:h-[420px] overflow-hidden">
                    {/* Border Sweep */}
                    <motion.div
                      className="absolute inset-0 rounded-3xl pointer-events-none"
                      initial={{ opacity: 0 }}
                      whileHover={{ opacity: reduceMotion ? 0 : 1 }}
                      transition={{ duration: 0.25 }}
                      style={{
                        background:
                          "linear-gradient(120deg, rgba(255,255,255,0) 10%, rgba(255,255,255,0.22) 30%, rgba(255,255,255,0) 55%)",
                      }}
                    />

                    {/* Glow */}
                    <motion.div
                      className="absolute -inset-1 rounded-[28px] blur-2xl opacity-0 pointer-events-none"
                      style={{
                        background: `radial-gradient(circle at 30% 20%, ${TEAL_LIGHT}55, transparent 55%)`,
                      }}
                      whileHover={{ opacity: reduceMotion ? 0 : 1 }}
                      transition={{ duration: 0.25 }}
                    />

                    {/* Image */}
                    <motion.div
                      className="absolute inset-0"
                      whileHover={reduceMotion ? {} : { scale: 1.12 }}
                      transition={{ duration: 0.9, ease: "easeOut" }}
                    >
                      <img
                        src={cat.image}
                        alt={cat.name}
                        className="h-full w-full object-cover object-center block"
                        loading="lazy"
                        onError={(e) => {
                          e.currentTarget.src =
                            "https://images.unsplash.com/photo-1615799998603-7c6270a45196?w=1600&q=80";
                        }}
                      />
                    </motion.div>

                    {/* Shine sweep (disable on reduced motion) */}
                    {!reduceMotion && (
                      <motion.div
                        className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100"
                        transition={{ duration: 0.2 }}
                      >
                        <motion.div
                          className="absolute -left-1/2 top-0 h-full w-1/2"
                          style={{
                            background:
                              "linear-gradient(90deg, transparent, rgba(255,255,255,0.25), transparent)",
                            transform: "skewX(-18deg)",
                          }}
                          animate={{ x: ["0%", "260%"] }}
                          transition={{
                            duration: 1.6,
                            repeat: Infinity,
                            ease: "linear",
                          }}
                        />
                      </motion.div>
                    )}

                    {/* Count Badge (responsive position + size) */}
                    <motion.div
                      className="absolute top-4 sm:top-5 z-20"
                      style={{ [isRTL ? "left" : "right"]: "16px" }}
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{
                        delay: 0.12 + index * 0.05,
                        type: "spring",
                        stiffness: 260,
                      }}
                    >
                      <div
                        className="px-3 sm:px-4 py-1.5 sm:py-2 rounded-full text-[11px] sm:text-xs font-black text-white shadow-lg"
                        style={{ background: TEAL }}
                      >
                        {cat.count}+
                      </div>
                    </motion.div>

                    {/* Content Overlay (mobile-friendly spacing) */}
                    <motion.div
                      className={`absolute bottom-0 left-0 right-0 z-20 p-5 sm:p-6 ${
                        isRTL ? "text-right" : "text-left"
                      }`}
                      initial={{ y: 14, opacity: 0.96 }}
                      whileHover={{ y: 0, opacity: 1 }}
                      transition={{ duration: 0.35 }}
                    >
                      <motion.h3
                        className="text-white font-black text-xl sm:text-2xl mb-1.5 sm:mb-2 tracking-tight"
                        whileHover={reduceMotion ? {} : { y: -6 }}
                        transition={{ duration: 0.25 }}
                      >
                        {cat.name}
                      </motion.h3>

                      <motion.p
                        className="text-white/90 text-xs sm:text-sm font-medium mb-3 sm:mb-4"
                        whileHover={reduceMotion ? {} : { y: -4 }}
                        transition={{ duration: 0.25, delay: 0.02 }}
                      >
                        {t("topCategories.productsCount", { count: cat.count })}
                      </motion.p>

                      <motion.div
                        className="inline-flex items-center gap-2"
                        whileHover={reduceMotion ? {} : { y: -4 }}
                        transition={{ duration: 0.25, delay: 0.04 }}
                      >
                        {/* <div
                          className="flex items-center gap-2 px-4 sm:px-5 py-2 sm:py-2.5 rounded-full font-bold text-xs sm:text-sm text-white relative overflow-hidden"
                          style={{ background: TEAL }}
                        >
                          <span className="relative z-10">
                            {t("topCategories.explore", "Explore")}
                          </span>

                          <motion.span
                            className="relative z-10"
                            animate={
                              reduceMotion
                                ? {}
                                : { x: isRTL ? [-2, 2, -2] : [2, -2, 2] }
                            }
                            transition={
                              reduceMotion
                                ? { duration: 0 }
                                : {
                                    duration: 1.5,
                                    repeat: Infinity,
                                    ease: "easeInOut",
                                  }
                            }
                          >
                            {isRTL ? "←" : "→"}
                          </motion.span>
                        </div> */}
                      </motion.div>
                    </motion.div>

                    {/* Bottom indicator */}
                    <motion.div
                      className="absolute bottom-0 left-0 right-0 h-2 overflow-hidden z-30"
                      initial={{ opacity: 0.75 }}
                      whileHover={{ opacity: 1 }}
                    >
                      <motion.div
                        className="absolute inset-0"
                        style={{
                          background: `linear-gradient(90deg, ${TEAL}, ${TEAL_LIGHT})`,
                        }}
                        initial={{ x: "-100%" }}
                        whileHover={{ x: "0%" }}
                        transition={{ duration: 0.55 }}
                      />
                    </motion.div>

                    {/* Soft dark overlay to improve text readability */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent z-10" />
                  </div>
                </motion.div>
              </motion.button>
            </motion.div>
          ))}
        </motion.div>

        {/* Decorative Dots (hide on mobile, show sm+) */}
        <motion.div
          className="absolute -bottom-10 left-1/2 -translate-x-1/2 hidden sm:block"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
        >
          <div className="flex gap-2">
            {[...Array(3)].map((_, i) => (
              <motion.div
                key={i}
                className="w-2 h-2 rounded-full"
                style={{ background: TEAL }}
                animate={
                  reduceMotion
                    ? {}
                    : { scale: [1, 1.5, 1], opacity: [0.3, 1, 0.3] }
                }
                transition={
                  reduceMotion
                    ? { duration: 0 }
                    : { duration: 1.5, repeat: Infinity, delay: i * 0.2 }
                }
              />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
