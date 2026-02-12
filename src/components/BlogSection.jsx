import React, { useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useTransform,
} from "framer-motion";
import { ChevronLeft, ChevronRight, Calendar } from "lucide-react";
import { useNavigate } from "react-router-dom";

const BRAND = "#088F8F";

export default function SimpleBlogSection() {
  const { t, i18n } = useTranslation();
  const dir = i18n.dir();
  const isRTL = dir === "rtl";
  const navigate = useNavigate();

  const data = t("blog", { returnObjects: true }) || {};
  const posts = useMemo(() => (Array.isArray(data.items) ? data.items : []), [data]);

  const [currentPage, setCurrentPage] = useState(0);
  const postsPerPage = 3;
  const totalPages = Math.ceil(posts.length / postsPerPage);

  const currentPosts = posts.slice(
    currentPage * postsPerPage,
    (currentPage + 1) * postsPerPage
  );

  const nextPage = () => {
    if (currentPage < totalPages - 1) setCurrentPage((p) => p + 1);
  };

  const prevPage = () => {
    if (currentPage > 0) setCurrentPage((p) => p - 1);
  };

  return (
    <section
      dir={dir}
      className="relative w-full overflow-hidden bg-gray-50
                 py-12 sm:py-16"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-white via-gray-50 to-gray-100" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-8 sm:mb-12"
        >
          <motion.h2
            className="text-2xl sm:text-3xl md:text-4xl font-black text-gray-900 mb-3"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.05 }}
          >
            {data.title || "Latest Articles"}
          </motion.h2>

          <motion.div
            className="mx-auto h-1 rounded-full"
            style={{ background: BRAND }}
            initial={{ width: 0 }}
            whileInView={{ width: 96 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.15 }}
          />

          {data.subtitle && (
            <motion.p
              className="mt-4 text-sm sm:text-base text-gray-600 max-w-2xl mx-auto"
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.18 }}
            >
              {data.subtitle}
            </motion.p>
          )}
        </motion.div>

        {/* Blog Grid */}
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          variants={{
            hidden: { opacity: 0 },
            show: { opacity: 1, transition: { staggerChildren: 0.08 } },
          }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3
                     gap-5 sm:gap-6 lg:gap-8 mb-8 sm:mb-12"
        >
          <AnimatePresence mode="popLayout">
            {currentPosts.map((post, index) => (
              <TiltBlogCard
                key={`${post.id || index}-${currentPage}`}
                post={post}
                index={index}
                isRTL={isRTL}
                navigate={navigate}
                t={t}
              />
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Navigation */}
        {totalPages > 1 && (
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="flex items-center justify-center gap-3 sm:gap-4"
          >
            <motion.button
              onClick={isRTL ? nextPage : prevPage}
              disabled={currentPage === 0}
              whileHover={{ scale: currentPage === 0 ? 1 : 1.06 }}
              whileTap={{ scale: currentPage === 0 ? 1 : 0.95 }}
              className={`p-2.5 sm:p-3 rounded-full transition-all ${
                currentPage === 0
                  ? "bg-gray-200 text-gray-400 cursor-not-allowed"
                  : "bg-white text-gray-700 shadow-md hover:shadow-lg"
              }`}
              style={currentPage !== 0 ? { color: BRAND } : {}}
              aria-label="Previous page"
            >
              <ChevronLeft size={18} className="sm:w-5 sm:h-5" />
            </motion.button>

            <div className="flex items-center gap-2">
              {[...Array(totalPages)].map((_, i) => (
                <motion.button
                  key={i}
                  onClick={() => setCurrentPage(i)}
                  whileHover={{ scale: 1.15 }}
                  whileTap={{ scale: 0.95 }}
                  className="rounded-full transition-all"
                  style={{
                    width: i === currentPage ? 12 : 10,
                    height: i === currentPage ? 12 : 10,
                    background: i === currentPage ? BRAND : "#D1D5DB",
                  }}
                  animate={{ scale: i === currentPage ? 1.15 : 1 }}
                  aria-label={`Go to page ${i + 1}`}
                />
              ))}
            </div>

            <motion.button
              onClick={isRTL ? prevPage : nextPage}
              disabled={currentPage === totalPages - 1}
              whileHover={{ scale: currentPage === totalPages - 1 ? 1 : 1.06 }}
              whileTap={{ scale: currentPage === totalPages - 1 ? 1 : 0.95 }}
              className={`p-2.5 sm:p-3 rounded-full transition-all ${
                currentPage === totalPages - 1
                  ? "bg-gray-200 text-gray-400 cursor-not-allowed"
                  : "bg-white text-gray-700 shadow-md hover:shadow-lg"
              }`}
              style={currentPage !== totalPages - 1 ? { color: BRAND } : {}}
              aria-label="Next page"
            >
              <ChevronRight size={18} className="sm:w-5 sm:h-5" />
            </motion.button>
          </motion.div>
        )}
      </div>
    </section>
  );
}

function TiltBlogCard({ post, index, isRTL, navigate }) {
  const mx = useMotionValue(0);
  const my = useMotionValue(0);

  const rotateX = useTransform(my, [-20, 20], [8, -8]);
  const rotateY = useTransform(mx, [-20, 20], [-8, 8]);

  // ✅ disable tilt on touch devices / mobile
  const isTouch =
    typeof window !== "undefined" &&
    ("ontouchstart" in window || navigator.maxTouchPoints > 0);

  const onMove = (e) => {
    if (isTouch) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    mx.set(Math.max(-20, Math.min(20, x / 10)));
    my.set(Math.max(-20, Math.min(20, y / 10)));
  };

  const onLeave = () => {
    mx.set(0);
    my.set(0);
  };

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 22, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -10, scale: 0.98 }}
      transition={{
        duration: 0.55,
        ease: [0.16, 1, 0.3, 1],
        delay: index * 0.05,
      }}
      className="group rounded-2xl bg-white overflow-hidden shadow-lg ring-1 ring-black/5"
      style={{ perspective: 1200 }}
      onClick={() => navigate(post.link || "/blog")}
      role="button"
      tabIndex={0}
    >
      <motion.div
        onMouseMove={onMove}
        onMouseLeave={onLeave}
        style={{
          rotateX: isTouch ? 0 : rotateX,
          rotateY: isTouch ? 0 : rotateY,
          transformStyle: "preserve-3d",
        }}
        whileHover={{
          y: -10,
          boxShadow: "0 28px 70px rgba(0,0,0,0.16)",
        }}
        transition={{ type: "spring", stiffness: 200, damping: 18 }}
      >
        {/* Image */}
        <div className="relative h-44 sm:h-48 md:h-52 overflow-hidden bg-gray-200">
          <motion.img
            src={post.image}
            alt={post.title}
            className="w-full h-full object-cover"
            initial={{ scale: 1.05 }}
            whileHover={{ scale: 1.12 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            onError={(e) => {
              e.currentTarget.src =
                "https://images.unsplash.com/photo-1523726491678-bf852e717f6a?w=800&q=80";
            }}
          />

          {/* Overlay gradient */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/45 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

          {/* Date badge */}
          {post.date && (
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{
                delay: 0.18 + index * 0.05,
                type: "spring",
                stiffness: 220,
                damping: 18,
              }}
              className={`absolute top-3 sm:top-4 ${
                isRTL ? "right-3 sm:right-4" : "left-3 sm:left-4"
              } bg-white/95 backdrop-blur-md rounded-lg px-2.5 sm:px-3 py-1.5 sm:py-2
                shadow-md ring-1 ring-black/10`}
            >
              <div className="flex items-center gap-2">
                <Calendar size={14} style={{ color: BRAND }} />
                <span className="text-xs sm:text-sm font-semibold text-gray-700">
                  {post.date.day} {post.date.month}
                </span>
              </div>
            </motion.div>
          )}
        </div>

        {/* Content */}
        <div className={`p-4 sm:p-6 ${isRTL ? "text-right" : "text-left"}`}>
          <h3 className="text-lg sm:text-xl font-black text-gray-900 mb-2 sm:mb-3 line-clamp-2">
            {post.title}
          </h3>

          {post.excerpt && (
            <p className="text-gray-600 text-sm leading-relaxed line-clamp-3">
              {post.excerpt}
            </p>
          )}

          {/* Tiny accent line */}
          <div
            className={`mt-4 h-[2px] w-14 rounded-full ${isRTL ? "ml-auto" : ""}`}
            style={{
              background: `linear-gradient(90deg, ${BRAND}, rgba(8,143,143,0.18))`,
            }}
          />
        </div>
      </motion.div>
    </motion.article>
  );
}
