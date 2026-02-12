import React from "react";
import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const BRAND = "#088F8F";

export default function AboutCTA() {
  const { t, i18n } = useTranslation();
  const dir = i18n.dir();
  const isRTL = dir === "rtl";

  return (
    <section dir={dir} className="bg-gray-50 py-12 sm:py-14 lg:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className={`rounded-3xl bg-white shadow-sm ring-1 ring-black/5 p-6 sm:p-8 lg:p-10
          flex flex-col md:flex-row gap-6 md:gap-8 items-start md:items-center justify-between
          ${isRTL ? "md:flex-row-reverse" : ""}`}
        >
          {/* Text */}
          <div className={`${isRTL ? "text-right" : "text-left"} max-w-2xl`}>
            <h3 className="text-xl sm:text-2xl md:text-3xl font-black text-gray-900">
              {t("aboutCta.title")}
            </h3>

            <p className="mt-2 text-sm sm:text-base text-gray-600 leading-relaxed">
              {t("aboutCta.text")}
            </p>

            <div
              className="mt-4 h-[3px] w-14 sm:w-16 rounded-full"
              style={{
                background: `linear-gradient(90deg, ${BRAND}, rgba(8,143,143,0.15))`,
                marginLeft: isRTL ? "auto" : 0,
              }}
            />
          </div>

          {/* Buttons */}
          <div
            className={`w-full md:w-auto flex flex-col sm:flex-row gap-3 ${
              isRTL ? "md:justify-start" : "md:justify-end"
            }`}
          >
            <Link
              to={t("aboutCta.primaryLink")}
              className="w-full sm:w-auto text-center px-6 py-3 rounded-xl font-extrabold text-white shadow-sm"
              style={{ background: BRAND }}
            >
              {t("aboutCta.primary")}
            </Link>

            {/* Optional secondary button (kept, responsive-ready) */}
            {/* <Link
              to={t("aboutCta.secondaryLink")}
              className="w-full sm:w-auto text-center px-6 py-3 rounded-xl font-extrabold border"
              style={{ borderColor: `${BRAND}45`, color: BRAND }}
            >
              {t("aboutCta.secondary")}
            </Link> */}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
