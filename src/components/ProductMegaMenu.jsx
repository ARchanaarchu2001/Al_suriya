import React, { useEffect, useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronRight } from "lucide-react";

const BRAND = "#088F8F";

export default function ProductMegaMenu({ onNavigate, onClose }) {
  const { t, i18n } = useTranslation();
  const dir = i18n.dir();
  const isRTL = dir === "rtl";

  const data = t("productMegaMenu", { returnObjects: true }) || {};
  const categories = useMemo(
    () => (Array.isArray(data.categories) ? data.categories : []),
    [data]
  );

  const [activeCatId, setActiveCatId] = useState(categories?.[0]?.id || "");
  const activeCategory =
    categories.find((c) => c.id === activeCatId) || categories?.[0];

  const [activeSubId, setActiveSubId] = useState(
    activeCategory?.subs?.[0]?.id || ""
  );
  const [previewMode, setPreviewMode] = useState("category"); 
// "category" | "sub"


 useEffect(() => {
  setActiveSubId(activeCategory?.subs?.[0]?.id || "");
  setPreviewMode("category"); // ✅ show category image when switching category
  // eslint-disable-next-line react-hooks/exhaustive-deps
}, [activeCatId]);


  const subs = activeCategory?.subs || [];
  const activeSub = subs.find((s) => s.id === activeSubId) || subs?.[0];

  // ✅ preview image: sub OR category OR fallback
 const previewImage =
  previewMode === "sub"
    ? (activeSub?.image || activeCategory?.image)
    : (activeCategory?.image || activeSub?.image);

    

  const go = (url) => {
    if (!url) return;
    onNavigate?.(url);
    onClose?.();
  };

  // ✅ If too many subs, use 2 columns to avoid scroll and keep everything visible
  const useTwoCols = subs.length > 12;

  // ✅ Smaller card height + smaller rows
  const catBtn =
    "w-full rounded-none px-6 py-3.5 flex items-center justify-between font-extrabold transition";
  const subBtnBase =
    "w-full rounded-lg px-4 py-2 font-semibold transition flex items-center justify-between gap-4";
  const subTextClass = "text-[13px] md:text-[13px] leading-none truncate";
  const catTextClass = "text-[16px] md:text-[16px] truncate";

  return (
    <div dir={dir} className="w-full overflow-x-hidden">
      <div className="w-full overflow-hidden rounded-xl shadow-2xl ring-1 ring-black/10 bg-white">
        {/* ✅ Reduced mega menu height */}
        <div className="grid grid-cols-12 min-h-[420px]">
          {/* LEFT (Categories) */}
          <aside className="col-span-12 lg:col-span-3 bg-[#0b0b0b] text-white overflow-hidden">
            <div className="px-6 pt-5 pb-3">
              <p className="text-[12px] tracking-[0.22em] uppercase text-white/60 font-black">
                {t("productMegaMenu.title", "Categories")}
              </p>
            </div>

            <div className="pb-3">
              {categories.map((cat) => {
                const isActive = cat.id === activeCatId;

                return (
                  <button
                    key={cat.id}
                  onMouseEnter={() => {
  setActiveCatId(cat.id);
  setPreviewMode("category");
}}
onClick={() => {
  setActiveCatId(cat.id);
  setPreviewMode("category");
}}

                    className={`${catBtn} ${
                      isActive ? "text-white" : "text-white/90 hover:text-white"
                    }`}
                    style={{
                      background: isActive ? BRAND : "transparent",
                      flexDirection: isRTL ? "row-reverse" : "row",
                    }}
                  >
                    <span className={catTextClass}>{cat.name}</span>
                    <ChevronRight
                      size={16}
                      className={`${isRTL ? "rotate-180" : ""} opacity-90`}
                    />
                  </button>
                );
              })}
            </div>
          </aside>

          {/* MIDDLE (Sub categories) */}
          <div className="col-span-12 lg:col-span-4 bg-[#0b0b0b] text-white border-l border-white/10 overflow-hidden">
            <div className="px-7 pt-5 pb-4">
              <p className="text-[12px] tracking-[0.22em] uppercase text-white/60 font-black">
                {t("productMegaMenu.subTitle", "Sub Categories")}
              </p>

              <h4 className="mt-2 text-[22px] font-black uppercase tracking-wide">
                {activeCategory?.name}
              </h4>

              <div
                className="mt-3 h-[3px] w-16 rounded-full"
                style={{
                  background: `linear-gradient(90deg, ${BRAND}, rgba(8,143,143,0.15))`,
                  marginLeft: isRTL ? "auto" : 0,
                }}
              />
            </div>

            {/* ✅ No scroll — compact spacing + optional 2 columns */}
            <div className="px-7 pb-6">
              <div
                className={`grid ${
                  useTwoCols ? "grid-cols-2 gap-x-6" : "grid-cols-1"
                } gap-y-2`}
              >
                {subs.map((sub) => {
                  const isActiveSub = sub.id === activeSubId;

                  return (
                    <motion.button
                      key={sub.id}
                    onMouseEnter={() => {
  setActiveSubId(sub.id);
  setPreviewMode("sub");
}}
onClick={() => {
  setActiveSubId(sub.id);
  setPreviewMode("sub");
  go(sub.link);
}}

                      whileHover={{ x: isRTL ? -5 : 5 }}
                      transition={{ type: "spring", stiffness: 320, damping: 22 }}
                      className={`${subBtnBase} ${
                        isActiveSub
                          ? "bg-white/12 ring-1 ring-white/15"
                          : "hover:bg-white/5"
                      }`}
                      style={{ textAlign: isRTL ? "right" : "left" }}
                    >
                      <span className={subTextClass}>{sub.name}</span>
                      <span className="text-white/45 text-sm leading-none">
                        ↗
                      </span>
                    </motion.button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* RIGHT (Preview) */}
          <div className="col-span-12 lg:col-span-5 bg-[#0b0b0b] text-white border-l border-white/10 relative overflow-hidden">
            <div className="px-7 pt-5 pb-6 h-full">
              <AnimatePresence mode="wait">
                <motion.div
                  key={`${activeCatId}-${activeSubId}`}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.22 }}
                  className="h-full"
                >
                  {/* ✅ Smaller preview image */}
                  <div className="rounded-2xl overflow-hidden ring-1 ring-white/10 shadow-xl">
                    <div className="relative aspect-[16/11] overflow-hidden">
                      <motion.img
                        src={previewImage}
                        alt={activeSub?.name || activeCategory?.name}
                        className="h-full w-full object-cover"
                        initial={{ scale: 1.06 }}
                        animate={{ scale: 1 }}
                        transition={{ duration: 0.55 }}
                        loading="lazy"
                        onError={(e) => {
                          e.currentTarget.src =
                            "https://images.unsplash.com/photo-1615799998603-7c6270a45196?w=1600&q=80";
                        }}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent" />
                    </div>
                  </div>

                  <div className={`mt-4 ${isRTL ? "text-right" : "text-left"}`}>
                    <h3 className="text-[20px] font-black truncate">
                      {activeSub?.name}
                    </h3>

                    <p className="mt-2 text-white/70 text-[12px] leading-relaxed line-clamp-2">
                      {activeSub?.desc}
                    </p>

                    <div
                      className={`mt-4 flex ${
                        isRTL ? "justify-end" : "justify-start"
                      }`}
                    >
                      {/* <motion.button
                        whileHover={{ scale: 1.04 }}
                        whileTap={{ scale: 0.96 }}
                        onClick={() => go(activeSub?.link)}
                        className="rounded-full px-6 py-2.5 text-[13px] font-extrabold text-white shadow-lg"
                        style={{
                          background: `linear-gradient(135deg, ${BRAND}, #0aafaf)`,
                        }}
                      >
                        {t("productMegaMenu.viewMore", "View More")}
                      </motion.button> */}
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* subtle glow */}
            <div
              className="absolute inset-0 pointer-events-none opacity-25"
              style={{
                background: `radial-gradient(700px 420px at ${
                  isRTL ? "80%" : "20%"
                } 30%, rgba(8,143,143,0.35), transparent 70%)`,
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
