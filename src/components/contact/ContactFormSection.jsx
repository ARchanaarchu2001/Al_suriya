import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import { Send } from "lucide-react";

const BRAND = "#088F8F";

export default function ContactFormSectionSimple() {
  const { t, i18n } = useTranslation();
  const dir = i18n.dir();
  const isRTL = dir === "rtl";

  const [form, setForm] = useState({
    name: "",
    email: "",
    company: "",
    region: "",
    message: "",
  });
  const [loading, setLoading] = useState(false);

  const onChange = (e) => setForm((p) => ({ ...p, [e.target.name]: e.target.value }));

  const onSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    // TODO: connect API / EmailJS here
    setTimeout(() => {
      setLoading(false);
      alert(t("contact.form.success"));
      setForm({ name: "", email: "", company: "", region: "", message: "" });
    }, 700);
  };

  const wrap = {
    hidden: { opacity: 0, y: 14 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1], staggerChildren: 0.07 },
    },
  };

  const item = {
    hidden: { opacity: 0, y: 10 },
    show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: [0.16, 1, 0.3, 1] } },
  };

  return (
    <section dir={dir} className="bg-white py-12">
      <div className="max-w-3xl mx-auto px-4">
        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className={`${isRTL ? "text-right" : "text-left"}`}
        >
          <p className="text-xs font-black uppercase tracking-[0.22em] text-gray-500">
            {t("contact.form.kicker")}
          </p>
          <h2 className="mt-2 text-2xl md:text-3xl font-black text-gray-900">
            {t("contact.form.title")}
          </h2>
          <p className="mt-3 text-gray-600 leading-relaxed">
            {t("contact.form.subtitle")}
          </p>

          <div
            className="mt-4 h-[3px] w-14 rounded-full"
            style={{ background: BRAND, marginLeft: isRTL ? "auto" : 0 }}
          />
        </motion.div>

        {/* Form */}
        <motion.form
          onSubmit={onSubmit}
          variants={wrap}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-90px" }}
          className="mt-8 rounded-3xl bg-white shadow-sm ring-1 ring-black/10 p-6 md:p-8"
        >
          <div className="grid md:grid-cols-2 gap-4">
            <motion.div variants={item}>
              <Field
                label={t("contact.form.fields.name")}
                name="name"
                value={form.name}
                onChange={onChange}
                placeholder={t("contact.form.placeholders.name")}
                rtl={isRTL}
              />
            </motion.div>

            <motion.div variants={item}>
              <Field
                label={t("contact.form.fields.email")}
                name="email"
                type="email"
                value={form.email}
                onChange={onChange}
                placeholder={t("contact.form.placeholders.email")}
                rtl={isRTL}
              />
            </motion.div>

            <motion.div variants={item}>
              <Field
                label={t("contact.form.fields.company")}
                name="company"
                value={form.company}
                onChange={onChange}
                placeholder={t("contact.form.placeholders.company")}
                rtl={isRTL}
              />
            </motion.div>

            <motion.div variants={item}>
              <Field
                label={t("contact.form.fields.region")}
                name="region"
                value={form.region}
                onChange={onChange}
                placeholder={t("contact.form.placeholders.region")}
                rtl={isRTL}
              />
            </motion.div>
          </div>

          <motion.div variants={item} className="mt-4">
            <label className="text-sm font-extrabold text-gray-800">
              {t("contact.form.fields.message")}
            </label>
            <textarea
              name="message"
              value={form.message}
              onChange={onChange}
              placeholder={t("contact.form.placeholders.message")}
              rows={5}
              className={`mt-2 w-full rounded-2xl border bg-white px-4 py-3 text-gray-900 outline-none focus:ring-4 ${
                isRTL ? "text-right" : "text-left"
              }`}
              style={{ borderColor: "rgba(0,0,0,0.12)" }}
            />
          </motion.div>

          <motion.div
            variants={item}
            className={`mt-6 flex ${isRTL ? "justify-start" : "justify-end"}`}
          >
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              disabled={loading}
              className="inline-flex items-center gap-2 px-7 py-3 rounded-full font-extrabold text-white disabled:opacity-60"
              style={{ background: BRAND }}
            >
              <Send size={18} />
              {loading ? t("contact.form.sending") : t("contact.form.submit")}
            </motion.button>
          </motion.div>
        </motion.form>
      </div>
    </section>
  );
}

function Field({ label, rtl, ...props }) {
  return (
    <div>
      <label className="text-sm font-extrabold text-gray-800">{label}</label>
      <input
        {...props}
        className={`mt-2 w-full rounded-2xl border bg-white px-4 py-3 text-gray-900 outline-none focus:ring-4 ${
          rtl ? "text-right" : "text-left"
        }`}
        style={{ borderColor: "rgba(0,0,0,0.12)" }}
      />
    </div>
  );
}
