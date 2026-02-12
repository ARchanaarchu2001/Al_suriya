import React, { useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { X } from "lucide-react";

const BRAND = "#088F8F";

/* ---------------------------------------------
   STAGGER (one-by-one) + PREMIUM "animated" feel
---------------------------------------------- */
const makeGridContainer = (delay = 0.06, stagger = 0.085) => ({
  hidden: {},
  visible: {
    transition: {
      delayChildren: delay,
      staggerChildren: stagger,
    },
  },
  exit: {
    transition: {
      staggerChildren: 0.04,
      staggerDirection: -1,
    },
  },
});

const makeGridItem = (reduced = false) => ({
  hidden: reduced
    ? { opacity: 0 }
    : { opacity: 0, y: 26, scale: 0.96, filter: "blur(14px)" },
  visible: reduced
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
  exit: reduced
    ? { opacity: 0, transition: { duration: 0.15 } }
    : {
        opacity: 0,
        y: 16,
        scale: 0.98,
        filter: "blur(10px)",
        transition: { duration: 0.35, ease: [0.2, 0.9, 0.2, 1] },
      },
});

/* ---------------------------------------------
   VIEWPORT ANIMATION for image cards
---------------------------------------------- */
const makeViewportAnimation = (reduced = false) => ({
  hidden: reduced
    ? { opacity: 0 }
    : { 
        opacity: 0, 
        y: 40, 
        scale: 0.92,
        filter: "blur(8px)",
        rotateX: 15
      },
  visible: reduced
    ? { 
        opacity: 1, 
        transition: { duration: 0.4 } 
      }
    : {
        opacity: 1,
        y: 0,
        scale: 1,
        filter: "blur(0px)",
        rotateX: 0,
        transition: {
          duration: 1.2,
          ease: [0.25, 0.46, 0.45, 0.94],
        },
      },
});

/* ---------------------------------------------
   Helper: Nice clamp without extra deps
---------------------------------------------- */
const clamp = (n, min, max) => Math.max(min, Math.min(max, n));

export default function InspirationPage() {
  const { t, i18n } = useTranslation();
  const dir = i18n.dir();
  const isRTL = dir === "rtl";
  const reduceMotion = useReducedMotion();

  const data = t("inspiration", { returnObjects: true }) || {};
  const items = useMemo(
    () => (Array.isArray(data.items) ? data.items : []),
    [data]
  );

  const [activeTag, setActiveTag] = useState("all");
  const [activeImage, setActiveImage] = useState(null);

  const tags = useMemo(() => {
    const allTags = new Set();
    items.forEach((it) => (it.tags || []).forEach((tg) => allTags.add(tg)));
    return ["all", ...Array.from(allTags)];
  }, [items]);

  const filtered = useMemo(() => {
    if (activeTag === "all") return items;
    return items.filter((x) => (x.tags || []).includes(activeTag));
  }, [items, activeTag]);

  // Dynamic stagger based on total images (so big lists don't take forever)
  const stagger = clamp(0.12 - filtered.length * 0.001, 0.05, 0.1);
  const gridContainer = makeGridContainer(0.05, stagger);
  const gridItem = makeGridItem(!!reduceMotion);

  return (
    <main dir={dir} className="min-h-screen bg-white">
      {/* =========================
          HERO
         ========================= */}
      <section
        className="relative overflow-hidden py-16 sm:py-20 bg-white"
        style={{
          background:
            "radial-gradient(900px 380px at 50% 0%, rgba(8,143,143,0.14), transparent 55%), radial-gradient(700px 300px at 12% 20%, rgba(8,143,143,0.10), transparent 60%), #ffffff",
        }}
      >
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <div className={`${isRTL ? "text-right" : "text-left"}`}>
            <motion.h1
              className="text-3xl sm:text-4xl md:text-6xl font-black text-gray-900 leading-tight"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            >
              {data.pageTitle || data.title || "Our Marble Collection"}
            </motion.h1>

            <motion.p
              className="mt-4 sm:mt-6 text-base sm:text-lg text-gray-600 max-w-3xl"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.08, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            >
              {data.pageSubtitle ||
                data.subtitle ||
                "Explore our stunning collection of premium marble designs"}
            </motion.p>

            {/* filters */}
            <div className="mt-8 sm:mt-10 flex flex-wrap gap-3">
              {tags.map((tg) => {
                const active = tg === activeTag;
                return (
                  <motion.button
                    key={tg}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setActiveTag(tg)}
                    className="px-5 py-2.5 rounded-full text-sm font-bold transition-all"
                    style={{
                      background: active ? BRAND : "rgba(8,143,143,0.08)",
                      color: active ? "white" : "rgba(17,24,39,0.85)",
                      border: active
                        ? "none"
                        : "1px solid rgba(8,143,143,0.18)",
                    }}
                  >
                    {tg === "all" ? "All" : tg}
                  </motion.button>
                );
              })}
            </div>
          </div>
        </div>

        {/* subtle particles */}
        <div className="absolute inset-0 opacity-70 pointer-events-none">
          {[...Array(18)].map((_, i) => (
            <motion.span
              key={i}
              className="absolute rounded-full"
              style={{
                background: BRAND,
                width: `${Math.random() * 3 + 2}px`,
                height: `${Math.random() * 3 + 2}px`,
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                opacity: 0.05 + Math.random() * 0.08,
              }}
              animate={{ y: [0, 80, 0], opacity: [0.05, 0.12, 0.05] }}
              transition={{
                duration: 7 + Math.random() * 6,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
          ))}
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-px bg-black/5" />
      </section>

      {/* =========================
          GRID (ANIMATED ONE-BY-ONE WITH VIEWPORT DETECTION)
         ========================= */}
      <section className="max-w-7xl mx-auto px-4 py-16">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTag}
            className="columns-1 sm:columns-2 md:columns-3 lg:columns-4 gap-4 [column-fill:_balance]"
            variants={gridContainer}
            initial="hidden"
            animate="visible"
            exit="exit"
          >
            {filtered.map((img, idx) => (
              <ViewportAnimatedImage
                key={img.id || `${activeTag}-${idx}`}
                img={img}
                idx={idx}
                onClick={() => setActiveImage(img)}
                variants={gridItem}
                reduceMotion={!!reduceMotion}
              />
            ))}
          </motion.div>
        </AnimatePresence>
      </section>

      {/* =========================
          MODAL
         ========================= */}
      <AnimatePresence>
        {activeImage && (
          <motion.div
            className="fixed inset-0 z-[999] bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveImage(null)}
          >
            <motion.div
              className="relative max-w-5xl w-full overflow-hidden rounded-2xl bg-white"
              initial={{ scale: 0.96, y: 12 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.96, y: 12 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setActiveImage(null)}
                className="absolute top-3 right-3 h-10 w-10 rounded-full bg-white grid place-items-center ring-1 ring-black/10"
                title="Close"
              >
                <X size={18} />
              </button>

              <img
                src={activeImage.src}
                alt={activeImage.alt || "preview"}
                className="w-full max-h-[75vh] object-contain bg-black"
              />

              <div className="p-5">
                <div className="flex items-start justify-between gap-4">
                  <div className={`${isRTL ? "text-right" : "text-left"}`}>
                    <p className="text-lg font-extrabold text-gray-900">
                      {activeImage.label || "Marble Design"}
                    </p>
                    {activeImage.caption && (
                      <p className="mt-2 text-gray-600">{activeImage.caption}</p>
                    )}
                  </div>

                  <span
                    className="px-3 py-1.5 rounded-full text-xs font-bold"
                    style={{
                      background: `${BRAND}12`,
                      color: BRAND,
                      border: `1px solid ${BRAND}20`,
                    }}
                  >
                    Featured
                  </span>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}

/* ======================================================
   IMAGE CARD (premium animated with viewport detection)
   - Animates when scrolled into view
   - Hover tilt + shimmer + breathing zoom
   - Responsive masonry-safe: break-inside-avoid
   ====================================================== */
function ViewportAnimatedImage({ img, idx, onClick, variants, reduceMotion }) {
  const tilt = reduceMotion ? 0 : idx % 2 === 0 ? -1.5 : 1.5;
  const viewportVariants = makeViewportAnimation(reduceMotion);

  return (
    <motion.button
      onClick={onClick}
      className="mb-4 w-full break-inside-avoid overflow-hidden rounded-2xl bg-gray-100 ring-1 ring-black/5 group relative"
      // Viewport animation - triggers when card enters view
      initial="hidden"
      whileInView="visible"
      viewport={{ 
        once: true,  // Only animate once
        margin: "-50px",  // Trigger animation slightly before entering viewport
        amount: 0.2  // Trigger when 20% of the card is visible
      }}
      variants={viewportVariants}
      // Hover interactions
      whileHover={
        reduceMotion
          ? { y: -2 }
          : { y: -4, rotate: tilt, scale: 1.01 }
      }
      whileTap={{ scale: 0.99 }}
      transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
    >
      {/* Image */}
      <div className="relative overflow-hidden">
        {/* slow breathing zoom */}
        <motion.div
          className="will-change-transform"
          animate={reduceMotion ? {} : { scale: [1, 1.045, 1] }}
          transition={
            reduceMotion
              ? { duration: 0 }
              : { duration: 9, repeat: Infinity, ease: "easeInOut" }
          }
        >
          <img
            src={img.src}
            alt={img.alt || "inspiration"}
            className="w-full h-auto object-cover"
            loading="lazy"
          />
        </motion.div>

        {/* overlay gradient */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-t from-black/45 via-black/0 to-transparent"
          initial={{ opacity: 0.15 }}
          whileHover={{ opacity: 0.35 }}
          transition={{ duration: 0.25 }}
        />

        {/* shimmer sweep */}
        {!reduceMotion && (
          <motion.div
            className="absolute inset-0 opacity-0 group-hover:opacity-100"
            style={{
              background:
                "linear-gradient(120deg, transparent 30%, rgba(255,255,255,0.45) 50%, transparent 70%)",
            }}
            initial={{ x: "-120%", y: "-120%" }}
            whileHover={{ x: "120%", y: "120%" }}
            transition={{ duration: 0.95, ease: "easeInOut" }}
          />
        )}
      </div>

      {/* Label */}
      {img.label && (
        <motion.div
          className="absolute bottom-3 left-3 right-3"
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.3 }}
        >
          <div className="inline-flex max-w-full items-center gap-2 rounded-full bg-black/55 px-3 py-1.5 text-xs font-bold text-white/90 backdrop-blur-md ring-1 ring-white/15">
            <motion.span
              className="h-2 w-2 rounded-full"
              style={{ background: BRAND }}
              animate={reduceMotion ? {} : { scale: [1, 1.25, 1], opacity: [1, 0.6, 1] }}
              transition={
                reduceMotion
                  ? { duration: 0 }
                  : { duration: 2, repeat: Infinity, ease: "easeInOut" }
              }
            />
            <span className="truncate">{img.label}</span>
          </div>
        </motion.div>
      )}

      {/* Corner accent */}
      <motion.div
        className="absolute top-3 right-3 w-9 h-9 rounded-full"
        style={{
          background: `radial-gradient(circle, ${BRAND}60, transparent)`,
        }}
        initial={{ scale: 0, rotate: -180 }}
        whileInView={{ scale: 1, rotate: 0 }}
        viewport={{ once: true }}
        transition={{
          delay: 0.4,
          type: "spring",
          damping: 14,
          stiffness: 220,
        }}
      />

      {/* Animated border pulse (subtle) */}
      {!reduceMotion && (
        <motion.div
          className="absolute inset-0 rounded-2xl pointer-events-none"
          initial={{ borderColor: `${BRAND}00` }}
          animate={{ borderColor: [`${BRAND}00`, `${BRAND}55`, `${BRAND}00`] }}
          transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
          style={{ border: `1.5px solid ${BRAND}00` }}
        />
      )}
    </motion.button>
  );
}