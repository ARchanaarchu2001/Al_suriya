import React from "react";
import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";

const BRAND = "#088F8F";

export default function AboutImageSplit() {
  const { t, i18n } = useTranslation();
  const dir = i18n.dir();
  const isRTL = dir === "rtl";

  return (
    <section dir={dir} className="bg-white py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-14 items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="rounded-3xl overflow-hidden shadow-sm ring-1 ring-black/5">
              <img
                src={t("aboutSplit.image")}
                alt="about"
                className="
                  w-full object-cover
                  h-[240px] sm:h-[320px] md:h-[420px] lg:h-[520px]
                "
                loading="lazy"
              />
            </div>

            {/* Decorative corners (responsive + RTL safe) */}
            <div
              className={`absolute -top-3 sm:-top-4 ${
                isRTL ? "-right-3 sm:-right-4" : "-left-3 sm:-left-4"
              } h-8 w-8 sm:h-10 sm:w-10 border-[5px] sm:border-[6px] rounded-xl`}
              style={{ borderColor: BRAND }}
            />
            <div
              className={`absolute -bottom-3 sm:-bottom-4 ${
                isRTL ? "-left-3 sm:-left-4" : "-right-3 sm:-right-4"
              } h-8 w-8 sm:h-10 sm:w-10 border-[5px] sm:border-[6px] rounded-xl`}
              style={{ borderColor: BRAND }}
            />
          </motion.div>

          {/* Text */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.6, delay: 0.08 }}
            className={`${isRTL ? "text-right" : "text-left"}`}
          >
            <p
              className="text-xs sm:text-sm font-extrabold uppercase tracking-[0.22em]"
              style={{ color: BRAND }}
            >
              {t("aboutSplit.kicker")}
            </p>

            <h2 className="mt-3 text-2xl sm:text-3xl md:text-5xl font-black text-gray-900 leading-tight">
              {t("aboutSplit.title")}
            </h2>

            <p className="mt-4 sm:mt-5 text-sm sm:text-base text-gray-600 leading-relaxed">
              {t("aboutSplit.text")}
            </p>

            {/* Optional CTA container (kept for future, responsive) */}
            <div className={`mt-7 sm:mt-8 flex ${isRTL ? "justify-end" : "justify-start"}`}>
              {/* 
              <Link
                to={t("aboutSplit.buttonLink")}
                className="px-6 sm:px-7 py-3 rounded-xl font-extrabold text-white shadow-lg text-sm sm:text-base"
                style={{ background: `linear-gradient(135deg, ${BRAND}, #0aafaf)` }}
              >
                {t("aboutSplit.button")}
              </Link> 
              */}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
