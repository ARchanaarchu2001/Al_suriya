import React, { useMemo } from "react";
import { useTranslation } from "react-i18next";
import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { PhoneCall, ArrowLeft, ArrowRight } from "lucide-react";

const BRAND = "#088F8F";

// ✅ Change this to your WhatsApp number (include country code, no +, no spaces)
const WHATSAPP_NUMBER = "971500000000";

export default function ProductDetailsPage() {
  const { t, i18n } = useTranslation();
  const dir = i18n.dir();
  const isRTL = dir === "rtl";

  const { id } = useParams();

  const data = t("products", { returnObjects: true }) || {};
  const items = useMemo(() => (Array.isArray(data.items) ? data.items : []), [data]);

  const product = useMemo(() => items.find((p) => String(p.id) === String(id)), [items, id]);

  const whatsappLink = useMemo(() => {
    if (!product) return "#";
    const msg = `Hello, I'm interested in this product:\n\n${product.name}\nCategory: ${product.category}\nLink: ${window.location.href}\n\nPlease share more details.`;
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
  }, [product]);

  if (!product) {
    return (
      <main dir={dir} className="min-h-screen bg-white">
        <div className="max-w-4xl mx-auto px-4 py-16">
          <div className="rounded-3xl bg-gray-50 ring-1 ring-black/10 p-6 text-gray-700">
            Product not found.
            <div className="mt-4">
              <Link to="/products" className="font-extrabold" style={{ color: BRAND }}>
                Go back to Products
              </Link>
            </div>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main dir={dir} className="min-h-screen bg-white">
      {/* Breadcrumb */}
      <section className="border-b border-black/10">
        <div className="max-w-7xl mx-auto px-4 py-5 flex items-center justify-between">
          <Link
            to="/products"
            className={`inline-flex items-center gap-2 font-extrabold text-sm ${isRTL ? "flex-row-reverse" : ""}`}
            style={{ color: BRAND }}
          >
            {isRTL ? <ArrowRight size={16} /> : <ArrowLeft size={16} />}
            Back to Products
          </Link>

          <span className="text-xs font-bold text-gray-500">
            {product.category} • {product.subcategory}
          </span>
        </div>
      </section>

      {/* Content */}
      <section className="max-w-7xl mx-auto px-4 py-10">
        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 rounded-3xl overflow-hidden ring-1 ring-black/10 bg-gray-100"
          >
            <img src={product.image} alt={product.name} className="w-full h-[420px] object-cover" />
          </motion.div>

          {/* Info */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
            className={`lg:col-span-5 ${isRTL ? "text-right" : "text-left"}`}
          >
            <p className="text-xs font-black uppercase tracking-[0.22em] text-gray-500">
              Product
            </p>

            <h1 className="mt-2 text-3xl md:text-4xl font-black text-gray-900">
              {product.name}
            </h1>

            <div
              className={`mt-4 h-[3px] w-24 rounded-full ${isRTL ? "ml-auto" : ""}`}
              style={{ background: `linear-gradient(90deg, ${BRAND}, rgba(8,143,143,0.15))` }}
            />

            <p className="mt-5 text-gray-700 leading-relaxed">
              {product.description || product.shortDesc || ""}
            </p>

            {/* WhatsApp */}
            <div className={`mt-7 flex ${isRTL ? "justify-start" : "justify-start"}`}>
              <a
                href={whatsappLink}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-extrabold text-white shadow-lg"
                style={{ background: BRAND }}
              >
                <PhoneCall size={18} />
                WhatsApp Inquiry
              </a>
            </div>

            {/* Optional extra blocks */}
            <div className="mt-8 rounded-3xl bg-white ring-1 ring-black/10 p-5">
              <p className="font-black text-gray-900">Need a quotation?</p>
              <p className="mt-2 text-sm text-gray-600">
                Send us this product name on WhatsApp and we’ll reply with sizes, finish, and pricing.
              </p>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
