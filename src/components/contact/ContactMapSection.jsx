import React from "react";
import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";

const BRAND = "#088F8F";

export default function ContactMapSection() {
  const { t, i18n } = useTranslation();
  const dir = i18n.dir();
  const isRTL = dir === "rtl";

  const map = t("contact.map", { returnObjects: true }) || {};

  return (
    <section dir={dir} className="bg-white py-12">
      <div className="max-w-7xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="rounded-3xl overflow-hidden shadow-sm ring-1 ring-black/10"
        >
          <div className="grid lg:grid-cols-12">
            {/* Map */}
            <div className="lg:col-span-8 bg-gray-100">
              <div className="relative w-full aspect-[16/9]">
                <iframe
                  title="map"
                  src={map.embedUrl}
                  className="absolute inset-0 w-full h-full"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>

            {/* Info */}
            <div className="lg:col-span-4 p-6 md:p-8 bg-white">
              <p className="text-sm font-black uppercase tracking-widest text-gray-500">
                {t("contact.map.kicker")}
              </p>
              <h3 className="mt-2 text-2xl font-black text-gray-900">
                {t("contact.map.title")}
              </h3>

              <div
                className="mt-4 h-[3px] w-14 rounded-full"
                style={{ background: BRAND, marginLeft: isRTL ? "auto" : 0 }}
              />

              <p className="mt-4 text-gray-600 leading-relaxed text-sm">
                {map.address}
              </p>

              <a
                href={map.directionsUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-5 inline-flex font-extrabold"
                style={{ color: BRAND }}
              >
                {t("contact.map.directions")}
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
