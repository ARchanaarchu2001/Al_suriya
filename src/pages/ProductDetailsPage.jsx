import React, { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { ArrowLeft, Star, Maximize2, X, ChevronLeft, ChevronRight } from "lucide-react";

const BRAND = "#088F8F";

export default function ProductDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { t, i18n } = useTranslation();
  const dir = i18n.dir();
  const isRTL = dir === "rtl";
  const reduceMotion = useReducedMotion();

  // ✅ Products from your JSON
  const productsData = t("contact.products", { returnObjects: true }) || {};
  const items = useMemo(
    () => (Array.isArray(productsData.items) ? productsData.items : []),
    [productsData]
  );

  const product = useMemo(() => items.find((p) => p.id === id), [items, id]);

  // ✅ Gallery images (fallback to single image)
  const gallery = useMemo(() => {
    if (!product) return [];
    if (Array.isArray(product.images) && product.images.length) return product.images;
    if (product.image) return [product.image];
    return [];
  }, [product]);

  const [activeIndex, setActiveIndex] = useState(0);
  const [zoomOpen, setZoomOpen] = useState(false);

  const thumbsRef = useRef(null);

  const WHATSAPP_NUMBER = "971562734445";

  // ✅ Prevent crash if product is not ready
  const whatsappText = product
    ? `Hi, I’m enquiring about:
Product: ${product.name}
Category: ${product.category} • ${product.subcategory}`
    : "Hi, I’m enquiring about a product.";

  const waLink = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(whatsappText)}`;

  useEffect(() => setActiveIndex(0), [id]);

  // Keyboard navigation
  useEffect(() => {
    const onKey = (e) => {
      if (!gallery.length) return;
      if (zoomOpen) {
        if (e.key === "Escape") setZoomOpen(false);
        if (e.key === "ArrowRight") next();
        if (e.key === "ArrowLeft") prev();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [zoomOpen, gallery.length, activeIndex]);

  const clampIndex = (n) => {
    if (!gallery.length) return 0;
    return (n + gallery.length) % gallery.length;
  };

  const next = () => setActiveIndex((i) => clampIndex(i + 1));
  const prev = () => setActiveIndex((i) => clampIndex(i - 1));

  const mainImage = gallery[activeIndex];

  const slugify = (s) => String(s || "").toLowerCase().trim().replace(/\s+/g, "-");
  const backToCategory = () => {
    const cat = slugify(product?.category);
    const sub = slugify(product?.subcategory);
    if (!cat) return navigate("/products");
    return navigate(`/products/${cat}/${sub}`);
  };

  const fadeUp = (delay = 0) => ({
    initial: reduceMotion ? { opacity: 0 } : { opacity: 0, y: 14, filter: "blur(6px)" },
    animate: reduceMotion ? { opacity: 1 } : { opacity: 1, y: 0, filter: "blur(0px)" },
    transition: { duration: 0.55, delay, ease: [0.16, 1, 0.3, 1] },
  });

  if (!product) {
    return (
      <main className="min-h-screen bg-white grid place-items-center px-4">
        <div className="text-center max-w-md">
          <p className="font-black text-xl text-gray-900">Product not found</p>
          <p className="mt-2 text-sm text-gray-600 font-semibold">
            The item you’re looking for doesn’t exist or the link is incorrect.
          </p>
          <button
            onClick={() => navigate("/products")}
            className="mt-5 px-6 py-3 rounded-full font-extrabold text-white"
            style={{ background: BRAND }}
          >
            Back to Products
          </button>
        </div>
      </main>
    );
  }

  return (
    <main dir={dir} className="min-h-screen bg-white">
      {/* Subtle premium background */}
      <div
        className="pointer-events-none fixed inset-0 -z-10"
        style={{
          background:
            "radial-gradient(900px 420px at 20% 0%, rgba(8,143,143,0.10), transparent 60%), radial-gradient(700px 380px at 90% 20%, rgba(0,0,0,0.06), transparent 55%)",
        }}
      />

      {/* Top bar */}
      <section className="sticky top-0 z-40 bg-white/80 backdrop-blur-xl border-b border-black/10">
        <div className="max-w-7xl mx-auto px-4 py-3 sm:py-4 flex items-center justify-between gap-3">
          <motion.button
            {...fadeUp(0)}
            onClick={() => navigate(-1)}
            className="inline-flex items-center gap-2 font-extrabold text-sm px-3 py-2 rounded-full hover:bg-black/5 transition whitespace-nowrap"
            style={{ color: BRAND }}
          >
            <ArrowLeft className={isRTL ? "rotate-180" : ""} size={18} />
            Back
          </motion.button>

          <motion.button
            {...fadeUp(0.05)}
            onClick={backToCategory}
            className="text-[11px] sm:text-xs font-black uppercase tracking-[0.22em] text-gray-600 hover:text-gray-900 transition truncate max-w-[55%] sm:max-w-none"
            title="Back to listing"
          >
            {product.category} • {product.subcategory}
          </motion.button>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 py-6 sm:py-10">
        <div className="grid lg:grid-cols-12 gap-6 sm:gap-10">
          {/* LEFT: Gallery */}
          <div className="lg:col-span-8">
            <motion.div {...fadeUp(0.08)} className="grid md:grid-cols-12 gap-4 sm:gap-5">
              {/* Thumbnails */}
              <div className="md:col-span-3 order-2 md:order-1">
                <div className="rounded-3xl ring-1 ring-black/10 bg-white p-3">
                  <div
                    className="flex md:flex-col gap-3 overflow-auto md:overflow-visible"
                    ref={thumbsRef}
                  >
                    {gallery.map((img, idx) => {
                      const active = idx === activeIndex;
                      return (
                        <motion.button
                          key={`${img}-${idx}`}
                          whileHover={{ y: reduceMotion ? 0 : -2 }}
                          whileTap={{ scale: 0.98 }}
                          onClick={() => setActiveIndex(idx)}
                          className="relative rounded-2xl overflow-hidden ring-1 transition flex-shrink-0"
                          style={{
                            borderColor: "transparent",
                            boxShadow: active ? `0 0 0 2px ${BRAND}` : "none",
                          }}
                        >
                          <img
                            src={img}
                            alt={`${product.name} ${idx + 1}`}
                            className="h-16 w-24 sm:h-20 sm:w-28 md:w-full md:h-24 object-cover"
                            loading="lazy"
                            onError={(e) => {
                              e.currentTarget.src =
                                "https://images.unsplash.com/photo-1615799998603-7c6270a45196?w=600&q=80";
                            }}
                          />
                          <div
                            className="absolute inset-0 pointer-events-none"
                            style={{
                              background: active
                                ? "linear-gradient(180deg, rgba(8,143,143,0.16), transparent 55%)"
                                : "linear-gradient(180deg, rgba(0,0,0,0.05), transparent 60%)",
                            }}
                          />
                        </motion.button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Main image */}
              <div className="md:col-span-9 order-1 md:order-2">
                <div className="rounded-[28px] overflow-hidden ring-1 ring-black/10 bg-gray-50 relative shadow-sm">
                  {/* controls */}
                  <div className="absolute top-3 sm:top-4 left-3 sm:left-4 z-10 flex gap-2">
                    <motion.button
                      whileHover={{ y: reduceMotion ? 0 : -1 }}
                      whileTap={{ scale: 0.96 }}
                      onClick={prev}
                      className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white/90 grid place-items-center ring-1 ring-black/10 hover:bg-white transition"
                      title="Previous"
                    >
                      <ChevronLeft className={isRTL ? "rotate-180" : ""} size={18} />
                    </motion.button>
                    <motion.button
                      whileHover={{ y: reduceMotion ? 0 : -1 }}
                      whileTap={{ scale: 0.96 }}
                      onClick={next}
                      className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white/90 grid place-items-center ring-1 ring-black/10 hover:bg-white transition"
                      title="Next"
                    >
                      <ChevronRight className={isRTL ? "rotate-180" : ""} size={18} />
                    </motion.button>
                  </div>

                  <div className="absolute top-3 sm:top-4 right-3 sm:right-4 z-10 flex gap-2">
                    <motion.button
                      whileHover={{ y: reduceMotion ? 0 : -1 }}
                      whileTap={{ scale: 0.96 }}
                      onClick={() => setZoomOpen(true)}
                      className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white/90 grid place-items-center ring-1 ring-black/10 hover:bg-white transition"
                      title="Zoom"
                    >
                      <Maximize2 size={18} />
                    </motion.button>
                  </div>

                  {/* image */}
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={mainImage}
                      src={mainImage}
                      alt={product.name}
                      className="w-full h-[320px] sm:h-[420px] md:h-[560px] object-cover"
                      initial={
                        reduceMotion
                          ? { opacity: 0 }
                          : { opacity: 0, y: 10, scale: 1.02, filter: "blur(6px)" }
                      }
                      animate={
                        reduceMotion
                          ? { opacity: 1 }
                          : { opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }
                      }
                      exit={
                        reduceMotion
                          ? { opacity: 0 }
                          : { opacity: 0, y: -10, scale: 1.01, filter: "blur(6px)" }
                      }
                      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                      onError={(e) => {
                        e.currentTarget.src =
                          "https://images.unsplash.com/photo-1615799998603-7c6270a45196?w=1200&q=80";
                      }}
                    />
                  </AnimatePresence>

                  <div className="absolute inset-x-0 bottom-0 h-20 sm:h-24 bg-gradient-to-t from-black/20 to-transparent pointer-events-none" />
                </div>

                {/* small dots */}
                {gallery.length > 1 && (
                  <div className="mt-4 flex items-center justify-center gap-2">
                    {gallery.map((_, i) => (
                      <button
                        key={i}
                        onClick={() => setActiveIndex(i)}
                        className="h-2.5 rounded-full transition"
                        style={{
                          width: i === activeIndex ? 22 : 8,
                          background: i === activeIndex ? BRAND : "rgba(0,0,0,0.14)",
                        }}
                        aria-label={`Go to image ${i + 1}`}
                      />
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          </div>

          {/* RIGHT: Details */}
          <aside className="lg:col-span-4">
            <motion.div {...fadeUp(0.12)} className="rounded-3xl bg-white ring-1 ring-black/10 p-5 sm:p-6 shadow-sm">
              <p className="text-[11px] sm:text-xs font-black uppercase tracking-[0.22em] text-gray-500">
                {product.category} • {product.subcategory}
              </p>

              <h1 className="mt-3 text-2xl sm:text-3xl md:text-4xl font-black text-gray-900 leading-tight">
                {product.name}
              </h1>

              {/* Rating */}
              <div className="mt-4 flex items-center gap-2">
                <div className="flex items-center gap-1">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} size={16} className="fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <span className="text-xs font-extrabold text-gray-500">Premium selection</span>
              </div>

              <div
                className="mt-5 h-[3px] w-20 rounded-full"
                style={{
                  background: `linear-gradient(90deg, ${BRAND}, rgba(8,143,143,0.15))`,
                  marginLeft: isRTL ? "auto" : 0,
                }}
              />

              <motion.p {...fadeUp(0.18)} className="mt-6 text-gray-600 font-semibold leading-relaxed text-sm sm:text-base">
                {product.description}
              </motion.p>

              {/* Actions */}
              <div className="mt-7 grid gap-3">
                <motion.button
                  whileHover={{ y: reduceMotion ? 0 : -2 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full px-6 py-4 rounded-2xl text-white font-extrabold shadow-sm"
                  style={{ background: `linear-gradient(135deg, ${BRAND}, #0aa7a7)` }}
                  onClick={() => navigate("/contact")}
                >
                  Send Enquiry
                </motion.button>

                <motion.a
                  whileHover={{ y: reduceMotion ? 0 : -2 }}
                  whileTap={{ scale: 0.98 }}
                  href={waLink}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full px-6 py-4 rounded-2xl font-extrabold text-white text-center shadow-sm"
                  style={{ background: "#25D366" }}
                >
                  Need Help? Chat with us
                </motion.a>
              </div>

              {/* Specs */}
              <motion.div {...fadeUp(0.22)} className="mt-8 rounded-2xl ring-1 ring-black/10 p-5 bg-white">
                <SpecRow label="Category" value={product.category} />
                <div className="h-px bg-black/10 my-3" />
                <SpecRow label="Subcategory" value={product.subcategory} />
              </motion.div>
            </motion.div>

            {/* Small CTA card */}
            <motion.div {...fadeUp(0.26)} className="mt-5 rounded-3xl ring-1 ring-black/10 p-5 sm:p-6 bg-white shadow-sm">
              <p className="text-sm font-black text-gray-900">Need a matching stone set?</p>
              <p className="mt-1 text-xs text-gray-600 font-semibold">
                We can suggest similar tones and finishes for your project.
              </p>
              <motion.button
                whileHover={{ y: reduceMotion ? 0 : -2 }}
                whileTap={{ scale: 0.98 }}
                onClick={backToCategory}
                className="mt-4 w-full rounded-2xl px-5 py-3 font-extrabold"
                style={{ background: "rgba(8,143,143,0.10)", color: BRAND }}
              >
                Browse More {product.category}
              </motion.button>
            </motion.div>
          </aside>
        </div>
      </section>

      {/* ✅ Zoom modal */}
      <AnimatePresence>
        {zoomOpen && (
          <motion.div
            className="fixed inset-0 z-[2000] bg-black/70 p-3 sm:p-4 md:p-10"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setZoomOpen(false)}
          >
            <motion.div
              className="w-full h-full rounded-3xl overflow-hidden ring-1 ring-white/10 bg-black grid place-items-center relative"
              initial={reduceMotion ? { opacity: 0 } : { scale: 0.98, opacity: 0 }}
              animate={reduceMotion ? { opacity: 1 } : { scale: 1, opacity: 1 }}
              exit={reduceMotion ? { opacity: 0 } : { scale: 0.98, opacity: 0 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setZoomOpen(false)}
                className="absolute top-3 sm:top-4 right-3 sm:right-4 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white/10 grid place-items-center ring-1 ring-white/10 hover:bg-white/15 transition"
              >
                <X className="text-white" size={18} />
              </button>

              <div className="absolute top-3 sm:top-4 left-3 sm:left-4 flex gap-2">
                <button
                  onClick={prev}
                  className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white/10 grid place-items-center ring-1 ring-white/10 hover:bg-white/15 transition"
                >
                  <ChevronLeft className={`text-white ${isRTL ? "rotate-180" : ""}`} size={18} />
                </button>
                <button
                  onClick={next}
                  className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white/10 grid place-items-center ring-1 ring-white/10 hover:bg-white/15 transition"
                >
                  <ChevronRight className={`text-white ${isRTL ? "rotate-180" : ""}`} size={18} />
                </button>
              </div>

              <motion.img
                key={`zoom-${mainImage}`}
                src={mainImage}
                alt="zoom"
                className="max-h-[86vh] sm:max-h-[90vh] max-w-[94vw] sm:max-w-[95vw] object-contain"
                initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 10, filter: "blur(6px)" }}
                animate={reduceMotion ? { opacity: 1 } : { opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -10, filter: "blur(6px)" }}
                transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              />

              {gallery.length > 1 && (
                <div className="absolute bottom-3 sm:bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-2">
                  {gallery.map((_, i) => (
                    <button
                      key={`z-dot-${i}`}
                      onClick={() => setActiveIndex(i)}
                      className="h-2.5 rounded-full transition"
                      style={{
                        width: i === activeIndex ? 22 : 8,
                        background:
                          i === activeIndex ? "rgba(255,255,255,0.9)" : "rgba(255,255,255,0.35)",
                      }}
                    />
                  ))}
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}

function SpecRow({ label, value }) {
  return (
    <div className="flex items-center justify-between gap-4">
      <span className="font-black text-gray-900">{label}</span>
      <span className="font-bold text-gray-600 truncate">{value}</span>
    </div>
  );
}
