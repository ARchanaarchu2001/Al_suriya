import React, { useMemo } from "react";
import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";

const BRAND = "#088F8F";

export default function ServicesIntroWhite() {
  const { t, i18n } = useTranslation();
  const dir = i18n.dir();
  const isRTL = dir === "rtl";

  const bullets = useMemo(() => {
    const raw = t("servicesPage.intro.bullets", { returnObjects: true });
    return Array.isArray(raw) ? raw : [];
  }, [t]);

  const container = {
    hidden: { opacity: 0, y: 10 },
    show: {
      opacity: 1,
      y: 0,
      transition: { staggerChildren: 0.07, duration: 0.55, ease: "easeOut" },
    },
  };

  const item = {
    hidden: { opacity: 0, y: 12 },
    show: { opacity: 1, y: 0, transition: { duration: 0.45 } },
  };

  return (
    <section dir={dir} className="relative w-full overflow-hidden bg-white">
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 lg:py-16">
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.35 }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start"
        >
          {/* LEFT: Title + description */}
          <motion.div variants={item} className="lg:col-span-5">
            <div
              className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 text-[11px] sm:text-xs font-black tracking-widest uppercase ${
                isRTL ? "flex-row-reverse" : ""
              }`}
              style={{
                borderColor: "rgba(0,0,0,0.08)",
                color: "rgba(0,0,0,0.65)",
                background: "rgba(0,0,0,0.02)",
              }}
            >
              <span className="h-2 w-2 rounded-full" style={{ background: BRAND }} />
              {t("servicesPage.intro.badge", "Our Services")}
            </div>

            <h1
              className={`mt-4 text-2xl sm:text-3xl md:text-5xl font-black tracking-tight text-gray-900 ${
                isRTL ? "text-right" : "text-left"
              }`}
            >
              {t("servicesPage.intro.title")}
            </h1>

            <p
              className={`mt-3 sm:mt-4 max-w-xl text-sm sm:text-base text-gray-600 leading-relaxed ${
                isRTL ? "text-right" : "text-left"
              }`}
            >
              {t("servicesPage.intro.description")}
            </p>

            <div
              className={`mt-6 h-[3px] w-16 sm:w-20 rounded-full ${isRTL ? "ml-auto" : ""}`}
              style={{
                background: `linear-gradient(90deg, ${BRAND}, rgba(8,143,143,0.10))`,
              }}
            />
          </motion.div>

          {/* RIGHT: Timeline-style bullet cards */}
          <motion.div variants={item} className="lg:col-span-7">
            <div className="relative">
              {/* ✅ timeline line (hidden on mobile, visible from sm) */}
              <div
                className={`hidden sm:block absolute top-0 bottom-0 w-px ${
                  isRTL ? "right-4" : "left-4"
                }`}
                style={{ background: "rgba(0,0,0,0.08)" }}
              />

              <div className="space-y-4">
                {bullets.map((text, idx) => (
                  <motion.div
                    key={`${idx}-${String(text).slice(0, 20)}`}
                    variants={item}
                    whileHover={{ y: -2 }}
                    className={`group relative rounded-2xl border p-4 sm:p-5 md:p-6
                      ${isRTL ? "sm:pr-12" : "sm:pl-12"}
                      ${isRTL ? "pr-4" : "pl-4"}`}
                    style={{
                      borderColor: "rgba(0,0,0,0.06)",
                      background:
                        "linear-gradient(180deg, rgba(255,255,255,0.95), rgba(255,255,255,0.82))",
                      boxShadow: "0 16px 40px rgba(0,0,0,0.06)",
                    }}
                  >
                    {/* ✅ dot:
                        - on mobile: small inline badge inside card
                        - on sm+: positioned on the timeline */}
                    <div className="sm:hidden mb-3 inline-flex items-center gap-2">
                      <span
                        className="h-7 w-7 rounded-full grid place-items-center"
                        style={{
                          background: "rgba(8,143,143,0.12)",
                          border: "1px solid rgba(8,143,143,0.25)",
                        }}
                      >
                        <span className="text-xs font-black" style={{ color: BRAND }}>
                          {idx + 1}
                        </span>
                      </span>
                      <span className="text-[11px] font-extrabold uppercase tracking-widest text-gray-500">
                        {t("servicesPage.intro.step", "Step")} {idx + 1}
                      </span>
                    </div>

                    <div
                      className={`hidden sm:grid absolute top-6 h-8 w-8 rounded-full place-items-center ${
                        isRTL
                          ? "right-0 translate-x-1/2"
                          : "left-0 -translate-x-1/2"
                      }`}
                      style={{
                        background: "rgba(8,143,143,0.12)",
                        border: "1px solid rgba(8,143,143,0.25)",
                      }}
                    >
                      <span className="text-sm font-black" style={{ color: BRAND }}>
                        {idx + 1}
                      </span>
                    </div>

                    <p
                      className={`text-gray-800 font-semibold leading-relaxed text-sm sm:text-base ${
                        isRTL ? "text-right" : "text-left"
                      }`}
                    >
                      {text}
                    </p>

                    <div
                      className="mt-4 h-[2px] w-10 group-hover:w-full transition-all duration-500 rounded-full"
                      style={{
                        background: `linear-gradient(90deg, ${BRAND}, rgba(8,143,143,0.0))`,
                      }}
                    />
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
