import React from "react";
import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import { Target, Eye } from "lucide-react";

const BRAND = "#088F8F";

export default function MissionVisionCards() {
  const { t, i18n } = useTranslation();
  const dir = i18n.dir();
  const isRTL = dir === "rtl";

  const cards = [
    {
      icon: <Target size={22} />,
      title: t("missionVision.missionTitle"),
      text: t("missionVision.missionText"),
    },
    {
      icon: <Eye size={22} />,
      title: t("missionVision.visionTitle"),
      text: t("missionVision.visionText"),
    },
  ];

  return (
    <section dir={dir} className="bg-gray-50 py-12 sm:py-14 lg:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className={`mb-8 sm:mb-10 ${isRTL ? "text-right" : "text-left"}`}>
          <h2 className="text-xl sm:text-2xl md:text-3xl font-black text-gray-900">
            {t("missionVision.title")}
          </h2>
          <p className="mt-2 text-sm sm:text-base text-gray-600 max-w-2xl">
            {t("missionVision.subtitle")}
          </p>

          <div
            className="mt-4 h-[3px] w-14 sm:w-16 rounded-full"
            style={{
              background: `linear-gradient(90deg, ${BRAND}, rgba(8,143,143,0.15))`,
              marginLeft: isRTL ? "auto" : 0,
            }}
          />
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
          {cards.map((c, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.55, delay: i * 0.08 }}
              whileHover={{
                y: -6,
                boxShadow: "0 25px 60px rgba(0,0,0,0.10)",
              }}
              className="rounded-2xl bg-white p-5 sm:p-7 shadow-sm ring-1 ring-black/5"
            >
              {/* Top row */}
              <div
                className={`flex items-start gap-3 ${
                  isRTL ? "flex-row-reverse" : ""
                }`}
              >
                <div
                  className="h-11 w-11 sm:h-12 sm:w-12 rounded-2xl grid place-items-center flex-shrink-0"
                  style={{ background: `${BRAND}12`, color: BRAND }}
                >
                  {c.icon}
                </div>

                <div className={`${isRTL ? "text-right" : "text-left"}`}>
                  <h3 className="text-lg sm:text-xl font-black text-gray-900 leading-tight">
                    {c.title}
                  </h3>
                  <p className="mt-3 text-sm sm:text-base text-gray-600 leading-relaxed">
                    {c.text}
                  </p>
                </div>
              </div>

              {/* Bottom bar */}
              <div className="mt-6 h-1.5 w-full rounded-full bg-gray-100 overflow-hidden">
                <motion.div
                  className="h-full"
                  style={{ background: BRAND }}
                  initial={{ width: "0%" }}
                  whileInView={{ width: "38%" }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, ease: "easeOut", delay: 0.1 + i * 0.08 }}
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
