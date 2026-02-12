import React, { useMemo } from "react";
import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import { PhoneCall, Mail, MapPin, ArrowRight } from "lucide-react";

const BRAND = "#088F8F";

export default function ContactHeroV2() {
  const { t, i18n } = useTranslation();
  const dir = i18n.dir();
  const isRTL = dir === "rtl";

  const rawActions = t("contact.hero.actions", { returnObjects: true });
  const actions = Array.isArray(rawActions) ? rawActions : [];

  const container = {
    hidden: { opacity: 0, y: 20 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1], staggerChildren: 0.08 },
    },
  };

  const item = {
    hidden: { opacity: 0, y: 16 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } },
  };

  const fallbackAction = useMemo(
    () => ({
      id: "fallback",
      label: t("contact.hero.fallbackCta", { defaultValue: "Send Message" }),
      href: "/contact",
      icon: "email",
      variant: "primary",
    }),
    [t]
  );

  const finalActions = actions.length ? actions : [fallbackAction];

  return (
    <section dir={dir} className="relative overflow-hidden bg-white py-12">
      {/* animated soft grid */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute inset-0 opacity-50"
          style={{
            background:
              "radial-gradient(900px 500px at 50% 10%, rgba(8,143,143,0.18), transparent 70%)",
          }}
        />
        <motion.div
          aria-hidden
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
          className="absolute inset-0"
          style={{
            backgroundImage:
              "linear-gradient(rgba(0,0,0,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.05) 1px, transparent 1px)",
            backgroundSize: "42px 42px",
            maskImage:
              "radial-gradient(ellipse at center, black 55%, transparent 78%)",
            WebkitMaskImage:
              "radial-gradient(ellipse at center, black 55%, transparent 78%)",
          }}
        />
        {/* floating blobs */}
        <motion.div
          className="absolute -top-24 -left-24 h-72 w-72 rounded-full opacity-20"
          style={{ background: BRAND }}
          animate={{ y: [0, 18, 0], x: [0, 10, 0] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute -bottom-28 -right-28 h-80 w-80 rounded-full opacity-15"
          style={{ background: BRAND }}
          animate={{ y: [0, -16, 0], x: [0, -10, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-4">
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-120px" }}
          className={`grid lg:grid-cols-12 gap-10 items-center ${
            isRTL ? "text-right" : "text-left"
          }`}
        >
          {/* Left */}
          <div className="lg:col-span-7">
            <motion.p
              variants={item}
              className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-[0.22em] text-gray-500"
            >
              <span
                className="h-2 w-2 rounded-full"
                style={{ background: BRAND }}
              />
              {t("contact.hero.kicker")}
            </motion.p>

            <motion.h1
              variants={item}
              className="mt-4 text-4xl md:text-6xl font-black text-gray-900 leading-[1.02]"
            >
              {t("contact.hero.title")}
              <span className="block mt-2" style={{ color: BRAND }}>
                {t("contact.hero.titleAccent")}
              </span>
            </motion.h1>

            <motion.p
              variants={item}
              className="mt-4 text-gray-600 text-base md:text-lg leading-relaxed max-w-2xl"
            >
              {t("contact.hero.subtitle")}
            </motion.p>

            {/* actions */}
            <motion.div
              variants={item}
              className={`mt-7 flex flex-wrap gap-3 ${
                isRTL ? "justify-end" : "justify-start"
              }`}
            >
              {finalActions.map((a) => (
                <ActionPill key={a?.id || a?.label} a={a} />
              ))}
            </motion.div>
          </div>

          {/* Right - “glass” info card */}
          {/* <div className="lg:col-span-5">
            <motion.div
              variants={item}
              className="relative rounded-[28px] p-[1px]"
              style={{
                background:
                  "linear-gradient(135deg, rgba(8,143,143,0.35), rgba(0,0,0,0.06), rgba(8,143,143,0.18))",
              }}
            >
              <div className="rounded-[27px] bg-white/80 backdrop-blur-xl shadow-xl ring-1 ring-black/5 p-6">
                <div className="flex items-center justify-between">
                  <p className="font-black text-gray-900">
                    {t("contact.hero.cardTitle")}
                  </p>
                  <span
                    className="px-3 py-1 rounded-full text-xs font-extrabold"
                    style={{
                      background: "rgba(8,143,143,0.12)",
                      color: BRAND,
                      border: `1px solid rgba(8,143,143,0.25)`,
                    }}
                  >
                    {t("contact.hero.badge")}
                  </span>
                </div>

                <p className="mt-3 text-gray-600 text-sm leading-relaxed">
                  {t("contact.hero.cardText")}
                </p>

                <div className="mt-5 grid gap-3">
                  <MiniRow icon={<Mail size={16} />} label={t("contact.emailLabel", { defaultValue: "Email us" })} />
                  <MiniRow icon={<PhoneCall size={16} />} label={t("contact.phoneLabel", { defaultValue: "Call us" })} />
                  <MiniRow icon={<MapPin size={16} />} label={t("contact.locationLabel", { defaultValue: "Visit us" })} />
                </div>

                <div
                  className="mt-6 h-1.5 w-28 rounded-full"
                  style={{ background: `linear-gradient(90deg, ${BRAND}, #0aafaf)` }}
                />
              </div>
            </motion.div>
          </div> */}
        </motion.div>
      </div>
    </section>
  );
}

function ActionPill({ a }) {
  const variant = a?.variant || "outline";
  const href = a?.href || "#";
  const label = a?.label || "";
  const icon = a?.icon || "email";

  return (
    <motion.a
      href={href}
      target={a?.target || "_self"}
      rel="noreferrer"
      whileHover={{ y: -3 }}
      whileTap={{ scale: 0.98 }}
      className="inline-flex items-center gap-2 px-5 py-3 rounded-full font-extrabold text-sm shadow-sm ring-1 transition"
      style={{
        borderColor: `${BRAND}35`,
        color: variant === "primary" ? "white" : BRAND,
        background:
          variant === "primary"
            ? `linear-gradient(135deg, ${BRAND}, #0aafaf)`
            : "rgba(255,255,255,0.9)",
      }}
    >
      {icon === "phone" && <PhoneCall size={18} />}
      {icon === "email" && <Mail size={18} />}
      {icon === "map" && <MapPin size={18} />}
      <span>{label}</span>
      <ArrowRight size={16} />
    </motion.a>
  );
}

function MiniRow({ icon, label }) {
  return (
    <div className="flex items-center gap-3 rounded-2xl bg-white/70 ring-1 ring-black/5 px-4 py-3">
      <span className="text-gray-700">{icon}</span>
      <span className="text-sm font-bold text-gray-700">{label}</span>
    </div>
  );
}
