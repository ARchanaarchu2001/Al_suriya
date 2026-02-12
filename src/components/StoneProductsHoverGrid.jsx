import React, { useMemo } from "react";
import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const BRAND = "#088F8F";

export default function StoneProductsAnimated() {
  const { t, i18n } = useTranslation();
  const dir = i18n.dir();
  const isRTL = dir === "rtl";

  const products = useMemo(() => {
    const raw = t("stoneProducts.items", { returnObjects: true });
    return Array.isArray(raw) ? raw : [];
  }, [t]);

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.12, delayChildren: 0.2 },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 26 },
    show: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.65,
        ease: [0.16, 1, 0.3, 1],
      },
    },
  };

  return (
    <section
      dir={dir}
      className="w-full bg-gradient-to-b from-gray-50 to-white
                 py-14 sm:py-16 lg:py-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className={`mb-10 sm:mb-12 ${isRTL ? "text-right" : "text-left"}`}>
          <motion.div
            initial={{ opacity: 0, y: -14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
            className="inline-flex items-center gap-2 mb-4"
          >
            <motion.div
              className="w-2 h-2 rounded-full"
              style={{ background: BRAND }}
              animate={{ scale: [1, 1.4, 1], opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
            <span
              className="text-xs sm:text-sm font-bold tracking-wider uppercase"
              style={{ color: BRAND }}
            >
              {t("stoneProducts.subtitle", "Our Collection")}
            </span>
          </motion.div>

          <motion.div
            className="h-1 rounded-full"
            style={{ background: BRAND }}
            initial={{ width: 0 }}
            whileInView={{ width: "80px" }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.15 }}
          />
        </div>

        {/* Grid */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.12 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-7 lg:gap-8"
        >
          {products.map((p, index) => (
            <motion.article
              key={p.id || index}
              variants={cardVariants}
              whileHover="hover"
              whileTap={{ scale: 0.99 }}
              className="group relative"
            >
              <motion.div
                className="relative bg-white rounded-3xl overflow-hidden shadow-lg ring-1 ring-black/5"
                whileHover={{ y: -8 }}
                transition={{ duration: 0.3 }}
              >
                {/* Image */}
                <div className="relative h-56 sm:h-64 lg:h-72 overflow-hidden">
                  <motion.div
                    className="h-full w-full"
                    variants={{ hover: { scale: 1.12 } }}
                    transition={{ duration: 0.7, ease: "easeOut" }}
                  >
                    <img
                      src={p.image}
                      alt={p.name}
                      className="h-full w-full object-cover"
                      loading="lazy"
                      onError={(e) => {
                        e.currentTarget.src =
                          "https://images.unsplash.com/photo-1615799998603-7c6270a45196?w=1600&q=80";
                      }}
                    />
                  </motion.div>

                  {/* Gradient overlay */}
                  <motion.div
                    className="absolute inset-0"
                    style={{
                      background:
                        "linear-gradient(180deg, transparent 0%, rgba(0,0,0,0.10) 50%, rgba(0,0,0,0.60) 100%)",
                    }}
                    variants={{
                      hover: {
                        background:
                          "linear-gradient(180deg, transparent 0%, rgba(0,0,0,0.18) 40%, rgba(0,0,0,0.75) 100%)",
                      },
                    }}
                  />

                  {/* Badge */}
                  {p.badge && (
                    <motion.div
                      className={`absolute top-4 sm:top-5 ${
                        isRTL ? "left-4 sm:left-5" : "right-4 sm:right-5"
                      } z-10`}
                      initial={{ scale: 0, rotate: -45 }}
                      whileInView={{ scale: 1, rotate: 0 }}
                      viewport={{ once: true }}
                      transition={{
                        delay: 0.2 + index * 0.08,
                        type: "spring",
                        stiffness: 220,
                      }}
                    >
                      <div
                        className="px-3 sm:px-4 py-1.5 rounded-full text-[11px] sm:text-xs font-black text-white shadow-lg"
                        style={{ background: BRAND }}
                      >
                        {t(`stoneProducts.badges.${p.badge}`, {
                          defaultValue: p.badge,
                        })}
                      </div>
                    </motion.div>
                  )}

                  {/* Corner accent */}
                  <motion.div
                    className={`absolute bottom-0 ${
                      isRTL ? "left-0" : "right-0"
                    } w-16 h-16 sm:w-20 sm:h-20`}
                    style={{
                      background: BRAND,
                      clipPath: isRTL
                        ? "polygon(0 100%, 100% 100%, 0 0)"
                        : "polygon(100% 100%, 0 100%, 100% 0)",
                    }}
                    initial={{ opacity: 0 }}
                    variants={{ hover: { opacity: 0.14 } }}
                    transition={{ duration: 0.3 }}
                  />
                </div>

                {/* Content */}
                <div
                  className={`relative p-5 sm:p-6 ${
                    isRTL ? "text-right" : "text-left"
                  }`}
                >
                  <motion.h3
                    className="text-lg sm:text-xl font-black text-gray-900 mb-2"
                    variants={{ hover: { x: isRTL ? -5 : 5 } }}
                    transition={{ duration: 0.25 }}
                  >
                    {p.name}
                  </motion.h3>

                  {/* Tags */}
                  {Array.isArray(p.tags) && p.tags.length > 0 && (
                    <div
                      className={`flex flex-wrap gap-2 mb-4 ${
                        isRTL ? "justify-end" : "justify-start"
                      }`}
                    >
                      {p.tags.slice(0, 3).map((tag, idx) => (
                        <motion.span
                          key={idx}
                          className="px-2 py-1 rounded-md text-[11px] sm:text-xs font-semibold"
                          style={{
                            background: `${BRAND}10`,
                            color: BRAND,
                          }}
                          whileHover={{ scale: 1.05 }}
                        >
                          {tag}
                        </motion.span>
                      ))}
                    </div>
                  )}

                  {/* Description */}
                  {p.description && (
                    <motion.p
                      className="text-sm text-gray-600 leading-relaxed mb-4 line-clamp-2"
                      variants={{ hover: { opacity: 0.75 } }}
                    >
                      {p.description}
                    </motion.p>
                  )}

                  {/* Divider */}
                  <motion.div
                    className="h-px rounded-full mb-4"
                    style={{ background: `${BRAND}20` }}
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.25 + index * 0.07, duration: 0.6 }}
                  />

                  {/* Learn More */}
                  {/* <motion.a
                    href={p.link || "#"}
                    className={`inline-flex items-center gap-2 font-bold text-sm group/btn
                                ${isRTL ? "justify-end" : "justify-start"}`}
                    style={{ color: BRAND }}
                    variants={{ hover: { x: isRTL ? -8 : 8 } }}
                    transition={{ duration: 0.25 }}
                  >
                    <span>{t("stoneProducts.learnMore", "Learn More")}</span>

                    <motion.span
                      animate={{ x: isRTL ? [-2, 2, -2] : [2, -2, 2] }}
                      transition={{
                        duration: 1.5,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                      className="inline-flex"
                    >
                      {isRTL ? (
                        <ArrowRight className="rotate-180" size={16} />
                      ) : (
                        <ArrowRight size={16} />
                      )}
                    </motion.span>
                  </motion.a> */}
                </div>

                {/* ✅ Bottom Accent Bar (FIXED) */}
                <motion.div
                  className="h-1.5"
                  style={{
                    background: BRAND,
                    transformOrigin: isRTL ? "right" : "left",
                  }}
                  initial={{ scaleX: 0 }}
                  variants={{ hover: { scaleX: 1 } }}
                  transition={{ duration: 0.35 }}
                />
              </motion.div>

              {/* Hover glow */}
              <motion.div
                className="absolute -inset-2 rounded-3xl -z-10 blur-xl"
                style={{ background: `${BRAND}15` }}
                initial={{ opacity: 0 }}
                variants={{ hover: { opacity: 1 } }}
                transition={{ duration: 0.3 }}
              />
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
