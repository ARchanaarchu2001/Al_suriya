import React from "react";
import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import { ShieldCheck, Truck, Gem, Wrench } from "lucide-react";

const BRAND = "#088F8F";

export default function WhyChooseUs() {
  const { t, i18n } = useTranslation();
  const dir = i18n.dir();
  const isRTL = dir === "rtl";

  const items = [
    {
      icon: <Gem size={20} />,
      title: t("whyChoose.items.0.title"),
      text: t("whyChoose.items.0.text"),
    },
    {
      icon: <ShieldCheck size={20} />,
      title: t("whyChoose.items.1.title"),
      text: t("whyChoose.items.1.text"),
    },
    {
      icon: <Truck size={20} />,
      title: t("whyChoose.items.2.title"),
      text: t("whyChoose.items.2.text"),
    },
    {
      icon: <Wrench size={20} />,
      title: t("whyChoose.items.3.title"),
      text: t("whyChoose.items.3.text"),
    },
  ];

  return (
    <section dir={dir} className="bg-white py-12 sm:py-14 lg:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className={`${isRTL ? "text-right" : "text-left"} mb-8 sm:mb-10`}>
          <h2 className="text-xl sm:text-2xl md:text-3xl font-black text-gray-900">
            {t("whyChoose.title")}
          </h2>

          <p className="mt-2 text-sm sm:text-base text-gray-600 max-w-2xl">
            {t("whyChoose.subtitle")}
          </p>

          <div
            className="mt-4 h-[3px] w-14 sm:w-16 rounded-full"
            style={{
              background: `linear-gradient(90deg, ${BRAND}, rgba(8,143,143,0.15))`,
              marginLeft: isRTL ? "auto" : 0,
            }}
          />
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {items.map((it, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.55, delay: idx * 0.06 }}
              whileHover={{
                y: -8,
                boxShadow: "0 26px 70px rgba(0,0,0,0.12)",
              }}
              className="rounded-2xl p-5 sm:p-6 bg-white shadow-sm ring-1 ring-black/5 flex flex-col min-h-[190px]"
            >
              {/* Icon */}
              <div className={`flex ${isRTL ? "justify-end" : "justify-start"}`}>
                <div
                  className="h-11 w-11 rounded-2xl grid place-items-center"
                  style={{ background: `${BRAND}12`, color: BRAND }}
                >
                  {it.icon}
                </div>
              </div>

              {/* Title */}
              <h3
                className={`mt-4 font-extrabold text-gray-900 text-base sm:text-lg ${
                  isRTL ? "text-right" : "text-left"
                }`}
              >
                {it.title}
              </h3>

              {/* Text */}
              <p
                className={`mt-2 text-sm sm:text-[15px] text-gray-600 leading-relaxed ${
                  isRTL ? "text-right" : "text-left"
                }`}
              >
                {it.text}
              </p>

              {/* Bottom Accent */}
              <div className={`mt-auto pt-5 ${isRTL ? "self-end" : "self-start"}`}>
                <div className="h-[2px] w-10 rounded-full" style={{ background: BRAND }} />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
