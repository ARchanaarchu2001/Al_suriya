import React, { useMemo } from "react";
import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";

const BRAND = "#088F8F";

export default function ServiceFeatureSections() {
  const { t, i18n } = useTranslation();
  const dir = i18n.dir();
  const isRTL = dir === "rtl";

  const sections = useMemo(() => {
    const raw = t("servicesPage.sections", { returnObjects: true });
    return Array.isArray(raw) ? raw : [];
  }, [t]);

  const container = {
    hidden: {},
    show: { transition: { staggerChildren: 0.12 } },
  };

  const item = (from = 30) => ({
    hidden: { opacity: 0, y: 18, x: from },
    show: {
      opacity: 1,
      y: 0,
      x: 0,
      transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] },
    },
  });

  return (
    <section id="services" dir={dir} className="w-full bg-white py-10 sm:py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 sm:space-y-14">
        {sections.map((sec, idx) => {
          const reverse = idx % 2 === 1;
          const layoutReverse = isRTL ? !reverse : reverse;

          return (
            <motion.div
              key={sec.id || idx}
              id={sec.id}
              className="scroll-mt-24"
              variants={container}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.25 }}
            >
              <div
                className={`grid grid-cols-1 lg:grid-cols-2 items-center gap-8 md:gap-10 ${
                  layoutReverse ? "lg:[&>*:first-child]:order-2" : ""
                }`}
              >
                {/* Image */}
                <motion.div variants={item(layoutReverse ? 40 : -40)} className="relative">
                  <div className="relative overflow-hidden rounded-2xl sm:rounded-3xl shadow-sm ring-1 ring-black/5 bg-gray-100">
                    <img
                      src={sec.image || "/images/placeholder.jpg"}
                      alt={sec.title}
                      className="w-full object-cover
                                 h-[220px] sm:h-[280px] md:h-[360px] lg:h-[420px]"
                      loading="lazy"
                    />

                    {/* overlay */}
                    <div className="absolute inset-0 bg-gradient-to-tr from-black/25 via-transparent to-transparent" />

                    {/* teal glow */}
                    <motion.div
                      className="absolute -inset-10 opacity-40 blur-3xl"
                      style={{
                        background: `radial-gradient(closest-side, ${BRAND}55, transparent)`,
                      }}
                      animate={{ opacity: [0.2, 0.42, 0.2] }}
                      transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                    />
                  </div>

                  {/* accent corner (hide on small) */}
                  <div
                    className="hidden md:block absolute -bottom-4 -left-4 w-24 h-24 lg:w-28 lg:h-28 rounded-3xl"
                    style={{
                      background: "rgba(8,143,143,0.10)",
                      border: `1px solid rgba(8,143,143,0.25)`,
                    }}
                  />
                </motion.div>

                {/* Content */}
                <motion.div
                  variants={item(layoutReverse ? -40 : 40)}
                  className={`${isRTL ? "text-right" : "text-left"}`}
                >
                  <p
                    className="text-xs sm:text-sm font-semibold tracking-widest uppercase"
                    style={{ color: BRAND }}
                  >
                    {t("servicesPage.sectionLabel", { defaultValue: "Service" })}
                  </p>

                  <h2 className="mt-2 sm:mt-3 text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-black tracking-tight text-gray-900">
                    {sec.title}
                  </h2>

                  {sec.subtitle ? (
                    <p className="mt-3 sm:mt-4 text-sm sm:text-base text-gray-600 leading-relaxed">
                      {sec.subtitle}
                    </p>
                  ) : null}

                  {/* bullets */}
                  <ul className="mt-5 sm:mt-6 space-y-3">
                    {(Array.isArray(sec.bullets) ? sec.bullets : []).map((b, bIdx) => (
                      <li
                        key={`${sec.id}-${bIdx}`}
                        className={`flex items-start gap-3 ${
                          isRTL ? "flex-row-reverse text-right" : "text-left"
                        }`}
                      >
                        <span
                          className="mt-1 inline-flex shrink-0 h-7 w-7 items-center justify-center rounded-full text-white text-sm"
                          style={{ background: BRAND }}
                        >
                          ✓
                        </span>
                        <span className="text-sm sm:text-base text-gray-700 leading-relaxed break-words">
                          {b}
                        </span>
                      </li>
                    ))}
                  </ul>

                  {/* CTA */}
                  {sec.ctaText ? (
                    <div className={`mt-6 sm:mt-8 flex ${isRTL ? "justify-end" : "justify-start"}`}>
                      <a
                        href={sec.ctaLink || "#contact"}
                        className="inline-flex items-center justify-center px-5 sm:px-6 py-3 rounded-xl sm:rounded-2xl font-bold text-white shadow-sm text-sm sm:text-base"
                        style={{ background: BRAND }}
                      >
                        {sec.ctaText}
                        <span className={`${isRTL ? "mr-2" : "ml-2"}`}>→</span>
                      </a>
                    </div>
                  ) : null}
                </motion.div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
