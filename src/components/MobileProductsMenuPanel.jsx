import React, { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Sparkles } from "lucide-react";

const BRAND = "#088F8F";

export default function MobileProductsMenuPanel({
  categories = [],
  title = "Categories",
  subTitle = "Sub Categories",
  viewMore = "View More",
  onNavigate,
}) {
  const safeCats = Array.isArray(categories) ? categories : [];

  const normalized = useMemo(() => {
    return safeCats.map((c) => ({
      id: c.id || c.name,
      name: c.name || "",
      image: c.image || "/placeholder.webp",
      subs: (Array.isArray(c.subs) ? c.subs : []).map((s, idx) => ({
        id: s.id || `${c.id || c.name}-${idx}`,
        name: s.name || "",
        desc: s.desc || "",
        image: s.image || c.image || "/placeholder.webp",
        link: s.link || "#",
      })),
    }));
  }, [safeCats]);

  const [activeCatId, setActiveCatId] = useState(normalized?.[0]?.id || "");
  const activeCat = normalized.find((c) => c.id === activeCatId) || normalized[0];

  const [activeSubId, setActiveSubId] = useState(activeCat?.subs?.[0]?.id || "");

  useEffect(() => {
    const first = activeCat?.subs?.[0];
    setActiveSubId(first?.id || "");
  }, [activeCatId]); // eslint-disable-line

  const activeSub =
    activeCat?.subs?.find((x) => x.id === activeSubId) || activeCat?.subs?.[0];

  const wrap = {
    hidden: { opacity: 0, y: 10 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.45, ease: [0.16, 1, 0.3, 1], staggerChildren: 0.06 },
    },
  };

  const item = {
    hidden: { opacity: 0, y: 8 },
    show: { opacity: 1, y: 0, transition: { duration: 0.35 } },
  };

  return (
    <div className="rounded-3xl ring-1 ring-black/10 bg-white overflow-hidden">
      {/* hide scrollbars for chips */}
      <style>{`.hide-scroll::-webkit-scrollbar{display:none;}`}</style>

      {/* header */}
      <div className="px-4 py-4 border-b border-black/10">
        <div className="flex items-center gap-2">
          {/* <div
            className="w-9 h-9 rounded-2xl grid place-items-center"
            style={{ background: "rgba(8,143,143,0.12)", color: BRAND }}
          >
            <Sparkles size={18} />
          </div> */}
          <div className="flex-1">
            <p className="text-xs font-black uppercase tracking-[0.22em] text-gray-500">
              {title}
            </p>
            {/* <p className="text-lg font-black text-gray-900 leading-tight">
              {subTitle}
            </p> */}
          </div>
        </div>

        {/* category chips */}
        <div className="mt-4 hide-scroll flex gap-2 overflow-x-auto pb-2">
          {normalized.map((cat) => {
            const active = cat.id === activeCatId;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveCatId(cat.id)}
                className={`shrink-0 px-4 py-2 rounded-full text-sm font-extrabold border transition ${
                  active ? "text-white" : "text-gray-800 bg-white hover:bg-gray-50"
                }`}
                style={{
                  background: active ? BRAND : "white",
                  borderColor: active ? BRAND : "rgba(0,0,0,0.12)",
                }}
              >
                {cat.name}
              </button>
            );
          })}
        </div>
      </div>

      {/* body */}
      <div className="p-4">
        {/* Sub list */}
        <motion.div
          variants={wrap}
          initial="hidden"
          animate="show"
          className="rounded-2xl ring-1 ring-black/10 overflow-hidden"
        >
          <div className="px-4 py-3 bg-gray-50 border-b border-black/10">
            <p className="font-black text-gray-900">
              {(activeCat?.name || "").toUpperCase()}
            </p>
            <div className="mt-2 h-[3px] w-14 rounded-full" style={{ background: BRAND }} />
          </div>

          <div className="max-h-[260px] overflow-auto bg-white">
            {(activeCat?.subs || []).map((sub) => {
              const active = sub.id === activeSubId;
              return (
                <motion.button
                  key={sub.id}
                  variants={item}
                  onClick={() => setActiveSubId(sub.id)}
                  className={`w-full px-4 py-3 flex items-center justify-between gap-3 text-left transition border-b border-black/5 ${
                    active ? "bg-gray-50" : "hover:bg-gray-50"
                  }`}
                >
                  <div className="min-w-0">
                    <p className="font-extrabold text-gray-900 truncate">
                      {sub.name}
                    </p>
                    <p className="text-xs text-gray-500 truncate mt-1">
                      {sub.desc}
                    </p>
                  </div>
                  <ArrowUpRight
                    size={18}
                    className="shrink-0"
                    style={{ color: active ? BRAND : "rgba(0,0,0,0.35)" }}
                  />
                </motion.button>
              );
            })}
          </div>
        </motion.div>

        {/* Preview */}
        <div className="mt-4">
          <AnimatePresence mode="wait">
            {activeSub && (
              <motion.div
                key={activeSub.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                transition={{ duration: 0.22 }}
                className="rounded-3xl overflow-hidden ring-1 ring-black/10 bg-white"
              >
                <div className="h-44 w-full overflow-hidden bg-gray-100">
                  <img
                    src={activeSub.image}
                    alt={activeSub.name}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="p-4">
                  <p className="text-xl font-black text-gray-900">{activeSub.name}</p>
                  <p className="mt-2 text-sm text-gray-600 leading-relaxed">
                    {activeSub.desc}
                  </p>

                  <motion.button
                    whileHover={{ y: -1 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => onNavigate?.(activeSub.link)}
                    className="mt-4 inline-flex items-center gap-2 px-5 py-3 rounded-full font-extrabold text-white"
                    style={{ background: BRAND }}
                  >
                    {viewMore}
                    <ArrowUpRight size={18} />
                  </motion.button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
