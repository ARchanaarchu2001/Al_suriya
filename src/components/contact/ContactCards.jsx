import React from "react";
import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import { PhoneCall, Mail, MapPin, Clock, ArrowUpRight } from "lucide-react";

const BRAND = "#088F8F";

const ICONS = {
  phone: PhoneCall,
  email: Mail,
  location: MapPin,
  hours: Clock,
};

export default function ContactCardsSimple() {
  const { t, i18n } = useTranslation();
  const dir = i18n.dir();
  const isRTL = dir === "rtl";

  const rawCards = t("contact.cards", { returnObjects: true });
  const cards = Array.isArray(rawCards) ? rawCards : [];

  const wrap = {
    hidden: { opacity: 0, y: 12 },
    show: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.55,
        ease: [0.16, 1, 0.3, 1],
        staggerChildren: 0.08,
      },
    },
  };

  const cardV = {
    hidden: { opacity: 0, y: 14 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.45, ease: [0.16, 1, 0.3, 1] },
    },
  };

  return (
    <section dir={dir} className="bg-white py-10">
      <div className="max-w-7xl mx-auto px-4">
        {/* Heading (optional) */}
        <div className={`mb-6 ${isRTL ? "text-right" : "text-left"}`}>
          <h2 className="text-xl md:text-2xl font-black text-gray-900">
            {t("contact.cardsTitle", { defaultValue: "Contact Details" })}
          </h2>
          <div
            className="mt-3 h-[3px] w-14 rounded-full"
            style={{ background: BRAND, marginLeft: isRTL ? "auto" : 0 }}
          />
        </div>

        {/* If cards missing */}
        {cards.length === 0 ? (
          <div className="rounded-2xl bg-gray-50 ring-1 ring-black/10 p-6 text-gray-600">
            {t("contact.cardsFallback", {
              defaultValue:
                "Contact details are not configured yet. Please update your i18n JSON (contact.cards).",
            })}
          </div>
        ) : (
          <motion.div
            variants={wrap}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-80px" }}
            className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4"
          >
            {cards.map((c, idx) => {
              const Icon = ICONS[c?.icon] || MapPin;

              return (
                <motion.div
                  key={c?.id || idx}
                  variants={cardV}
                  whileHover={{ y: -5 }}
                  transition={{ type: "spring", stiffness: 260, damping: 18 }}
                  className="rounded-2xl bg-white ring-1 ring-black/10 p-5"
                >
                  <div
                    className={`flex items-start gap-3 ${
                      isRTL ? "flex-row-reverse" : ""
                    }`}
                  >
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center"
                      style={{ background: "rgba(8,143,143,0.12)", color: BRAND }}
                    >
                      <Icon size={18} />
                    </div>

                    <div className={`${isRTL ? "text-right" : "text-left"} flex-1`}>
                      <p className="font-black text-gray-900">{c?.title || ""}</p>
                      <p className="mt-2 text-gray-600 text-sm leading-relaxed">
                        {c?.text || ""}
                      </p>

                      {/* {c?.href ? (
                        <a
                          href={c.href}
                          className="mt-3 inline-flex items-center gap-1 text-sm font-extrabold"
                          style={{ color: BRAND }}
                        >
                          {c?.cta || t("contact.open", { defaultValue: "Open" })}
                          <ArrowUpRight size={16} />
                        </a>
                      ) : c?.cta ? (
                        <p className="mt-3 text-sm font-extrabold" style={{ color: BRAND }}>
                          {c.cta}
                        </p>
                      ) : null} */}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        )}
      </div>
    </section>
  );
}
