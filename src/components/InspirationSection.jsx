import React, { useMemo } from "react";
import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

const BRAND = "#088F8F";

export default function InspirationSectionWhite() {
  const { t, i18n } = useTranslation();
  const dir = i18n.dir();
  const isRTL = dir === "rtl";
  const navigate = useNavigate();

  const data = t("inspiration", { returnObjects: true }) || {};
  const items = useMemo(() => (Array.isArray(data.items) ? data.items : []), [data]);
  const previewItems = items.slice(0, 8);

  const gridVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.08, delayChildren: 0.06 },
    },
  };

  return (
    <section
      dir={dir}
      className="relative w-full overflow-hidden bg-white
                 py-12 sm:py-16 lg:py-20"
    >
      {/* ✅ White premium background */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(900px 360px at 15% 10%, rgba(8,143,143,0.14), transparent 58%), radial-gradient(900px 360px at 85% 20%, rgba(8,143,143,0.10), transparent 62%), linear-gradient(180deg, rgba(255,255,255,1), rgba(250,252,252,1))",
        }}
      />
      <SoftOrbs />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="text-center">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-white/70
                       px-3 sm:px-4 py-1.5 text-[10px] sm:text-xs font-black uppercase
                       tracking-[0.22em] text-gray-700 backdrop-blur-md"
          >
            <span className="h-2 w-2 rounded-full" style={{ background: BRAND }} />
            {data.badge || "Inspiration"}
          </motion.p>

          <motion.h2
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 0.6 }}
            className="mt-4 text-2xl sm:text-3xl md:text-5xl font-black text-gray-900"
          >
            {data.title}
          </motion.h2>

          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="mx-auto mt-4 h-[3px] w-16 sm:w-24 rounded-full"
            style={{
              background: `linear-gradient(90deg, ${BRAND}, rgba(8,143,143,0.12))`,
              transformOrigin: "center",
            }}
          />

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 0.6, delay: 0.05 }}
            className="mt-4 text-sm sm:text-base text-gray-600 max-w-3xl mx-auto"
          >
            {data.subtitle}
          </motion.p>
        </div>

        {/* ✅ Responsive grid */}
        <motion.div
          variants={gridVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.15 }}
          className="mt-8 sm:mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4
                     gap-4 sm:gap-5 lg:gap-6"
        >
          {previewItems.map((img, idx) => (
            <WhiteTile key={img.id || idx} img={img} idx={idx} isRTL={isRTL} />
          ))}
        </motion.div>

        {/* View More (full width on mobile) */}
        <div className="mt-10 flex justify-center">
          <motion.button
            whileHover={{
              scale: 1.04,
              boxShadow: "0 18px 45px rgba(8,143,143,0.18)",
            }}
            whileTap={{ scale: 0.98 }}
            onClick={() => navigate("/inspiration")}
            className="w-full sm:w-auto px-7 sm:px-8 py-3 rounded-xl font-extrabold uppercase tracking-wide text-white"
            style={{
              background: `linear-gradient(135deg, ${BRAND}, #0aafaf)`,
            }}
          >
            {data.viewMore}
          </motion.button>
        </div>
      </div>
    </section>
  );
}

function WhiteTile({ img, idx, isRTL }) {
  // ✅ responsive height pattern (smaller on mobile, bigger on desktop)
  const heightClass =
    idx % 6 === 0
      ? "h-[240px] sm:h-[320px] lg:h-[360px]"
      : idx % 5 === 0
      ? "h-[220px] sm:h-[280px] lg:h-[320px]"
      : "h-[200px] sm:h-[240px] lg:h-[240px]";

  const tileVariants = {
    hidden: { opacity: 0, y: 22, scale: 0.98 },
    show: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
    },
  };

  return (
    <motion.div
      variants={tileVariants}
      whileHover={{ y: -6 }}
      whileTap={{ scale: 0.99 }}
      transition={{ type: "spring", stiffness: 180, damping: 18 }}
      className={`group relative overflow-hidden rounded-3xl border border-black/5 bg-white
                  shadow-[0_18px_50px_rgba(0,0,0,0.08)] ${heightClass}`}
    >
      {/* image */}
      <motion.img
        src={img.src}
        alt={img.alt || "inspiration"}
        className="absolute inset-0 h-full w-full object-cover"
        loading="lazy"
        initial={{ scale: 1.05 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.0, ease: "easeOut" }}
        whileHover={{ scale: 1.12 }}
      />

      {/* subtle overlay */}
      {/* <div className="absolute inset-0 bg-gradient-to-t from-white/85 via-white/15 to-transparent opacity-90" /> */}

      {/* border glow on hover */}
      <div
        className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{
          boxShadow: "inset 0 0 0 1px rgba(8,143,143,0.25)",
        }}
      />

      {/* top tag */}
      {img.label && (
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.05 }}
          className={`absolute top-3 sm:top-4 ${isRTL ? "left-3 sm:left-4" : "right-3 sm:right-4"}`}
        >
          <div className="inline-flex max-w-[85%] items-center gap-2 rounded-full bg-white/85
                          px-2.5 sm:px-3 py-1.5 text-[11px] sm:text-xs font-black text-gray-800
                          backdrop-blur-md ring-1 ring-black/10"
          >
            <span className="h-2 w-2 rounded-full" style={{ background: BRAND }} />
            <span className="truncate">{img.label}</span>
          </div>
        </motion.div>
      )}

      {/* bottom text slab */}
      {/* <div
        className={`absolute bottom-3 sm:bottom-4 left-3 sm:left-4 right-3 sm:right-4 ${
          isRTL ? "text-right" : "text-left"
        }`}
      >
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55, delay: 0.06 }}
          className="rounded-2xl bg-white/80 backdrop-blur-md ring-1 ring-black/10
                     p-3 sm:p-4"
        >
          <p className="text-[13px] sm:text-sm font-extrabold text-gray-900 truncate">
            {img.title || img.label || "Inspiration"}
          </p>
          <p className="mt-1 text-[11px] sm:text-xs text-gray-600 line-clamp-2">
            {img.desc || "Explore premium ideas and finishes for your next space."}
          </p>

          <div
            className="mt-3 h-[2px] w-10 sm:w-12 rounded-full"
            style={{
              background: `linear-gradient(90deg, ${BRAND}, rgba(8,143,143,0.12))`,
            }}
          />
        </motion.div>
      </div> */}

      {/* shimmer sweep */}
      <div className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-200">
        <motion.div
          className="absolute -left-1/2 top-0 h-full w-1/2"
          style={{
            background:
              "linear-gradient(90deg, transparent, rgba(255,255,255,0.55), transparent)",
            transform: "skewX(-18deg)",
          }}
          animate={{ x: ["0%", "260%"] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "linear" }}
        />
      </div>
    </motion.div>
  );
}

/** soft floating orbs */
function SoftOrbs() {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {[...Array(10)].map((_, i) => (
        <motion.span
          key={i}
          className="absolute rounded-full"
          style={{
            width: `${70 + Math.random() * 140}px`,
            height: `${70 + Math.random() * 140}px`,
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            background: `radial-gradient(circle at 30% 30%, rgba(8,143,143,0.22), transparent 60%)`,
            filter: "blur(10px)",
            opacity: 0.55,
          }}
          animate={{
            y: [0, -18, 0],
            x: [0, 14, 0],
            opacity: [0.45, 0.65, 0.45],
          }}
          transition={{
            duration: 10 + Math.random() * 8,
            repeat: Infinity,
            ease: "easeInOut",
            delay: Math.random() * 2,
          }}
        />
      ))}
    </div>
  );
}
