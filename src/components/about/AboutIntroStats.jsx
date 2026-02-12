import React from "react";
import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";

const BRAND = "#088F8F";

export default function AboutIntroStats() {
  const { t, i18n } = useTranslation();
  const dir = i18n.dir();
  const isRTL = dir === "rtl";

  const stats = t("aboutIntroStats.stats", { returnObjects: true }) || [];

  return (
    <section dir={dir} className="bg-white py-12 sm:py-14 lg:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-14 items-start lg:items-center">
          {/* Left text */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.6 }}
            className={`${isRTL ? "text-right" : "text-left"}`}
          >
            <p
              className="text-xs sm:text-sm font-extrabold uppercase tracking-[0.22em]"
              style={{ color: BRAND }}
            >
              {t("aboutIntroStats.kicker")}
            </p>

            <h2 className="mt-3 text-2xl sm:text-3xl md:text-4xl font-black text-gray-900 leading-tight">
              {t("aboutIntroStats.title")}
            </h2>

            <div
              className="mt-4 h-[3px] w-14 sm:w-16 rounded-full"
              style={{
                background: `linear-gradient(90deg, ${BRAND}, rgba(8,143,143,0.15))`,
                marginLeft: isRTL ? "auto" : 0,
              }}
            />

            <p className="mt-4 sm:mt-5 text-sm sm:text-base text-gray-600 leading-relaxed">
              {t("aboutIntroStats.description")}
            </p>

            {/* Tags */}
            <div className={`mt-6 sm:mt-7 flex flex-wrap gap-2 sm:gap-3 ${isRTL ? "justify-end" : "justify-start"}`}>
              <span className="px-3 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-bold bg-gray-100 text-gray-700">
                {t("aboutIntroStats.tags.quality")}
              </span>
              <span className="px-3 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-bold bg-gray-100 text-gray-700">
                {t("aboutIntroStats.tags.export")}
              </span>
              <span className="px-3 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-bold bg-gray-100 text-gray-700">
                {t("aboutIntroStats.tags.custom")}
              </span>
            </div>
          </motion.div>

          {/* Right stats */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6"
          >
            {stats.map((s, idx) => (
              <div
                key={idx}
                className="rounded-2xl bg-white ring-1 ring-black/5 shadow-sm p-5 sm:p-6 min-h-[150px] flex flex-col"
              >
                <p
                  className="text-2xl sm:text-3xl md:text-4xl font-black leading-none"
                  style={{ color: BRAND }}
                >
                  {s.value}
                </p>

                <p className="mt-2 font-extrabold text-gray-900 text-sm sm:text-base">
                  {s.label}
                </p>

                <p className="mt-1 text-xs sm:text-sm text-gray-500 leading-relaxed">
                  {s.hint}
                </p>

                {/* subtle bottom accent */}
                <div
                  className="mt-auto pt-4"
                  style={{
                    borderTop: `1px solid rgba(0,0,0,0.06)`,
                  }}
                />
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
