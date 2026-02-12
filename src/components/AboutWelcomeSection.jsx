import React from "react";
import { useTranslation } from "react-i18next";
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
} from "framer-motion";

const BRAND = "#088F8F";

export default function AboutWelcomeSectionV2() {
  const { t, i18n } = useTranslation();
  const dir = i18n.dir();
  const isRTL = dir === "rtl";
  const reduceMotion = useReducedMotion();

  const data = t("aboutWelcome", { returnObjects: true }) || {};

  // ✅ Scroll-based parallax
  const { scrollYProgress } = useScroll();
  const y1 = useTransform(scrollYProgress, [0, 1], [0, reduceMotion ? -10 : -50]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, reduceMotion ? 10 : 50]);

  const cardEnter = {
    hidden: reduceMotion
      ? { opacity: 0 }
      : {
          opacity: 0,
          y: 60,
          rotate: isRTL ? -6 : 6,
          scale: 0.92,
          filter: "blur(12px)",
        },
    show: reduceMotion
      ? { opacity: 1, transition: { duration: 0.25 } }
      : {
          opacity: 1,
          y: 0,
          rotate: 0,
          scale: 1,
          filter: "blur(0px)",
          transition: { duration: 1, ease: [0.16, 1, 0.3, 1] },
        },
  };

  const imageReveal = {
    hidden: reduceMotion ? { opacity: 0 } : { scale: 1.18, opacity: 0.75 },
    show: reduceMotion
      ? { opacity: 1, transition: { duration: 0.25 } }
      : {
          scale: 1,
          opacity: 1,
          transition: { duration: 1.4, ease: [0.16, 1, 0.3, 1] },
        },
  };

  const shimmer = reduceMotion
    ? {}
    : {
        animate: { backgroundPosition: ["200% 0", "-200% 0"] },
        transition: { duration: 8, repeat: Infinity, ease: "linear" },
      };

  return (
    <section
      dir={dir}
      className="relative w-full bg-gradient-to-b from-white to-gray-50 overflow-hidden
                 py-14 sm:py-16 lg:py-20"
    >
      {/* Ambient glows */}
      <motion.div
        className="absolute top-1/4 left-1/4 rounded-full"
        style={{
          background: `radial-gradient(circle, ${BRAND}15, transparent 70%)`,
          filter: "blur(80px)",
          y: y1,
          width: "clamp(220px, 34vw, 420px)",
          height: "clamp(220px, 34vw, 420px)",
        }}
        animate={
          reduceMotion
            ? {}
            : { x: [0, 90, 0], y: [0, 40, 0], scale: [1, 1.15, 1] }
        }
        transition={
          reduceMotion
            ? { duration: 0 }
            : { duration: 20, repeat: Infinity, ease: "easeInOut" }
        }
      />
      <motion.div
        className="absolute bottom-1/4 right-1/4 rounded-full"
        style={{
          background: `radial-gradient(circle, ${BRAND}12, transparent 70%)`,
          filter: "blur(90px)",
          y: y2,
          width: "clamp(220px, 34vw, 420px)",
          height: "clamp(220px, 34vw, 420px)",
        }}
        animate={
          reduceMotion
            ? {}
            : { x: [0, -90, 0], y: [0, -50, 0], scale: [1, 1.12, 1] }
        }
        transition={
          reduceMotion
            ? { duration: 0 }
            : { duration: 25, repeat: Infinity, ease: "easeInOut" }
        }
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* ✅ MOBILE: Image first (order-1), Content second (order-2)
            ✅ DESKTOP (lg+): Content left, Image right
        */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* RIGHT (image) - FIRST on mobile */}
          <motion.div
            className="lg:col-span-7 relative order-1 lg:order-2"
            variants={cardEnter}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.25 }}
          >
            <div className="relative">
              {/* Glow */}
              <motion.div
                className="absolute -inset-6 sm:-inset-8 rounded-[40px]"
                style={{
                  background: `radial-gradient(800px 400px at ${
                    isRTL ? "70%" : "30%"
                  } 30%, ${BRAND}30, transparent 70%)`,
                  filter: "blur(60px)",
                }}
                animate={
                  reduceMotion
                    ? {}
                    : { opacity: [0.3, 0.5, 0.3], scale: [1, 1.06, 1] }
                }
                transition={
                  reduceMotion
                    ? { duration: 0 }
                    : { duration: 4, repeat: Infinity, ease: "easeInOut" }
                }
              />

              {/* Image card */}
              <motion.div
                className="relative rounded-3xl overflow-hidden shadow-2xl"
                whileHover={
                  reduceMotion
                    ? {}
                    : {
                        y: -10,
                        rotate: isRTL ? 1 : -1,
                        scale: 1.01,
                        boxShadow: `0 30px 60px ${BRAND}28`,
                      }
                }
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              >
                <div className="relative aspect-[4/3] sm:aspect-[16/10]">
                  <motion.img
                    src={data.image}
                    alt={data.title || "about"}
                    className="h-full w-full object-cover"
                    variants={imageReveal}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true }}
                  />

                  <motion.div
                    className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/20 to-transparent"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 0.25 }}
                  />

                  {!reduceMotion && (
                    <motion.div
                      className="absolute inset-0"
                      style={{
                        background:
                          "linear-gradient(135deg, transparent 40%, rgba(255,255,255,0.18) 50%, transparent 60%)",
                        backgroundSize: "200% 200%",
                      }}
                      whileHover={{
                        backgroundPosition: ["0% 0%", "100% 100%"],
                      }}
                      transition={{ duration: 0.8 }}
                    />
                  )}
                </div>
              </motion.div>

              {/* Decorative dots: show only sm+ */}
              <motion.div
                className={`absolute -top-6 sm:-top-8 ${
                  isRTL ? "sm:-left-8 -left-4" : "sm:-right-8 -right-4"
                } hidden sm:flex flex-col gap-4`}
                initial={{ opacity: 0, scale: 0 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.35, type: "spring", stiffness: 200 }}
              >
                {[...Array(3)].map((_, i) => (
                  <motion.div
                    key={i}
                    className="w-5 h-5 rounded-full"
                    style={{ background: BRAND }}
                    animate={
                      reduceMotion
                        ? {}
                        : { scale: [1, 1.35, 1], opacity: [0.5, 1, 0.5] }
                    }
                    whileHover={reduceMotion ? {} : { scale: 1.7, opacity: 1 }}
                    transition={{
                      duration: 2.5,
                      repeat: Infinity,
                      delay: i * 0.35,
                    }}
                  />
                ))}
              </motion.div>

              {/* Ring */}
              <motion.div
                className={`absolute -bottom-8 sm:-bottom-10 ${
                  isRTL ? "-right-6 sm:-right-10" : "-left-6 sm:-left-10"
                } w-20 h-20 sm:w-28 sm:h-28`}
                initial={{ opacity: 0, scale: 0, rotate: -180 }}
                whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.45, type: "spring", stiffness: 150 }}
              >
                <motion.div
                  className="w-full h-full rounded-full border-4"
                  style={{ borderColor: `${BRAND}35` }}
                  animate={reduceMotion ? {} : { rotate: 360 }}
                  transition={
                    reduceMotion
                      ? { duration: 0 }
                      : { duration: 25, repeat: Infinity, ease: "linear" }
                  }
                  whileHover={reduceMotion ? {} : { scale: 1.15, borderColor: BRAND }}
                >
                  <motion.div
                    className="w-full h-full rounded-full"
                    style={{ background: `${BRAND}15` }}
                    animate={reduceMotion ? {} : { scale: [1, 1.12, 1] }}
                    transition={
                      reduceMotion
                        ? { duration: 0 }
                        : { duration: 2.5, repeat: Infinity }
                    }
                  />
                </motion.div>
              </motion.div>
            </div>
          </motion.div>

          {/* LEFT (content) - SECOND on mobile */}
          <motion.div
            initial={{ opacity: 0, x: isRTL ? 40 : -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className={[
              "lg:col-span-5 order-2 lg:order-1",
              "text-center lg:text-left",
              isRTL ? "lg:text-right" : "",
            ].join(" ")}
          >
            {/* Kicker */}
            {data.kicker && (
              <motion.div
                className="relative inline-block mb-4 sm:mb-5"
                initial={{ opacity: 0, y: -16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: 0.1 }}
              >
                <motion.p
                  className="text-xs sm:text-sm font-bold tracking-widest uppercase relative z-10"
                  style={{ color: BRAND }}
                  whileHover={{ letterSpacing: "0.18em" }}
                  transition={{ duration: 0.3 }}
                >
                  {data.kicker}
                </motion.p>

                <motion.div
                  className="h-0.5 mt-1.5 rounded-full"
                  style={{
                    background: `linear-gradient(90deg, ${BRAND}, ${BRAND}60)`,
                  }}
                  initial={{ width: 0, opacity: 0 }}
                  whileInView={{ width: "100%", opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.9, delay: 0.25 }}
                />

                {!reduceMotion && (
                  <motion.div
                    className="absolute inset-0 rounded-full pointer-events-none opacity-60"
                    style={{
                      background: `linear-gradient(90deg, transparent, ${BRAND}35, transparent)`,
                      backgroundSize: "200% 100%",
                    }}
                    {...shimmer}
                  />
                )}
              </motion.div>
            )}

            {/* Title */}
            <motion.h2
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.15 }}
              className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-gray-900 leading-[1.12] mb-4 sm:mb-6"
            >
              {(data.title || "").split(" ").map((word, idx) => (
                <motion.span
                  key={idx}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: 0.22 + idx * 0.08 }}
                  whileHover={
                    reduceMotion
                      ? {}
                      : { color: BRAND, scale: 1.05, display: "inline-block" }
                  }
                  className="inline-block mr-2 sm:mr-3"
                >
                  {word}
                </motion.span>
              ))}
            </motion.h2>

            {/* Description */}
            {data.description && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.85, delay: 0.25 }}
                className="mb-7 sm:mb-8"
              >
                <motion.p className="text-gray-600 leading-relaxed text-base sm:text-lg max-w-2xl mx-auto lg:mx-0">
                  {data.description}
                </motion.p>
              </motion.div>
            )}

            {/* ✅ Buttons ONE ROW (mobile too) */}
            <div
              className={[
                "flex flex-nowrap gap-3 sm:gap-4",
                "items-center",
                "justify-center lg:justify-start",
                isRTL ? "lg:justify-end" : "",
              ].join(" ")}
            >
              {data.primaryCta && (
                <motion.a
                  href={data.primaryLink || "#"}
                  initial={{ opacity: 0, x: isRTL ? 16 : -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.7, delay: 0.35 }}
                  whileHover={
                    reduceMotion
                      ? {}
                      : {
                          scale: 1.03,
                          boxShadow: `0 15px 35px ${BRAND}35`,
                          y: -2,
                        }
                  }
                  whileTap={{ scale: 0.98 }}
                  className="group relative flex-1 sm:flex-none px-5 sm:px-8 py-3.5 sm:py-4 rounded-2xl font-bold text-white shadow-xl overflow-hidden text-center"
                  style={{ background: BRAND }}
                >
                  {!reduceMotion && (
                    <motion.div
                      className="absolute inset-0"
                      style={{
                        background:
                          "linear-gradient(90deg, transparent, rgba(255,255,255,0.28), transparent)",
                      }}
                      initial={{ x: "-100%" }}
                      whileHover={{ x: "100%" }}
                      transition={{ duration: 0.6 }}
                    />
                  )}
                  <span className="relative z-10 inline-flex items-center justify-center gap-2 whitespace-nowrap">
                    {data.primaryCta}
                    {!reduceMotion && (
                      <motion.span
                        animate={{ x: [0, 5, 0] }}
                        transition={{ duration: 1.2, repeat: Infinity }}
                      >
                        →
                      </motion.span>
                    )}
                  </span>
                </motion.a>
              )}

              {data.secondaryCta && (
                <motion.a
                  href={data.secondaryLink || "#"}
                  initial={{ opacity: 0, x: isRTL ? 16 : -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.7, delay: 0.42 }}
                  whileHover={
                    reduceMotion
                      ? {}
                      : {
                          scale: 1.03,
                          backgroundColor: BRAND,
                          color: "#FFFFFF",
                          y: -2,
                          boxShadow: `0 12px 30px ${BRAND}30`,
                        }
                  }
                  whileTap={{ scale: 0.98 }}
                  className="flex-1 sm:flex-none px-5 sm:px-8 py-3.5 sm:py-4 rounded-2xl font-bold border-2 transition-all duration-300 text-center whitespace-nowrap"
                  style={{
                    color: BRAND,
                    borderColor: BRAND,
                    background: "transparent",
                  }}
                >
                  {data.secondaryCta}
                </motion.a>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
