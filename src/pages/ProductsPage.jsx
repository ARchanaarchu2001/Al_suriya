import React, { useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { Link, useNavigate } from "react-router-dom";
import { Search, SlidersHorizontal, ArrowUpRight } from "lucide-react";

const BRAND = "#088F8F";

export default function ProductsPage() {
  const { t, i18n } = useTranslation();
  const dir = i18n.dir();
  const isRTL = dir === "rtl";
  const navigate = useNavigate();

  // ✅ You can replace this with API later
  // Expecting i18n structure: products.items = [{ id, name, category, subcategory, image, shortDesc, description }]
  const data = t("products", { returnObjects: true }) || {};
  const rawItems = data.items;
  const items = useMemo(() => (Array.isArray(rawItems) ? rawItems : []), [rawItems]);

  // ✅ Categories from your existing mega menu JSON
  const rawCats = t("productMegaMenu.categories", { returnObjects: true });
  const categories = useMemo(() => (Array.isArray(rawCats) ? rawCats : []), [rawCats]);

  const [selectedCat, setSelectedCat] = useState("all");
  const [q, setQ] = useState("");
  const [sort, setSort] = useState("default");

  const filtered = useMemo(() => {
    let list = [...items];

    if (selectedCat !== "all") {
      list = list.filter((p) => p.category?.toLowerCase() === selectedCat.toLowerCase());
    }

    if (q.trim()) {
      const s = q.toLowerCase();
      list = list.filter(
        (p) =>
          (p.name || "").toLowerCase().includes(s) ||
          (p.shortDesc || "").toLowerCase().includes(s) ||
          (p.category || "").toLowerCase().includes(s) ||
          (p.subcategory || "").toLowerCase().includes(s)
      );
    }

    if (sort === "az") list.sort((a, b) => (a.name || "").localeCompare(b.name || ""));
    if (sort === "za") list.sort((a, b) => (b.name || "").localeCompare(a.name || ""));

    return list;
  }, [items, selectedCat, q, sort]);

  return (
    <main dir={dir} className="min-h-screen bg-white">
      {/* Top heading */}
      <section className="border-b border-black/10 bg-white">
        <div className="max-w-7xl mx-auto px-4 py-10">
          <div className={`${isRTL ? "text-right" : "text-left"}`}>
            <p className="text-xs font-black uppercase tracking-[0.22em] text-gray-500">
              {t("products.badge", { defaultValue: "Products" })}
            </p>
            <h1 className="mt-2 text-3xl md:text-4xl font-black text-gray-900">
              {t("products.title", { defaultValue: "All Products" })}
            </h1>
            <div
              className={`mt-4 h-[3px] w-24 rounded-full ${isRTL ? "ml-auto" : ""}`}
              style={{ background: `linear-gradient(90deg, ${BRAND}, rgba(8,143,143,0.15))` }}
            />
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 py-10">
        <div className="grid lg:grid-cols-12 gap-8">
          {/* Sidebar */}
          <aside className="lg:col-span-3">
            <div className="sticky top-24 rounded-3xl bg-white ring-1 ring-black/10 shadow-sm overflow-hidden">
              <div className="p-5 border-b border-black/10">
                <p className="text-sm font-black text-gray-900">
                  {t("products.sidebarTitle", { defaultValue: "Product Categories" })}
                </p>
                <p className="mt-1 text-xs text-gray-500">
                  {t("products.sidebarHint", { defaultValue: "Choose a category to filter." })}
                </p>
              </div>

              <div className="p-3">
                <CategoryRow
                  label={t("products.all", { defaultValue: "All Products" })}
                  active={selectedCat === "all"}
                  onClick={() => setSelectedCat("all")}
                  isRTL={isRTL}
                />

                {categories.map((c) => (
                  <CategoryRow
                    key={c.id || c.name}
                    label={c.name}
                    active={selectedCat === (c.name || "")}
                    onClick={() => setSelectedCat(c.name)}
                    isRTL={isRTL}
                  />
                ))}
              </div>
            </div>
          </aside>

          {/* Grid */}
          <div className="lg:col-span-9">
            {/* Toolbar */}
            <div className="flex flex-col md:flex-row md:items-center gap-3 md:gap-4 justify-between">
              {/* Search */}
              <div className="relative w-full md:max-w-md">
                <Search className={`absolute top-1/2 -translate-y-1/2 ${isRTL ? "right-4" : "left-4"}`} size={18} />
                <input
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                  placeholder={t("products.search", { defaultValue: "Search products..." })}
                  className={`w-full rounded-full border px-11 py-3 text-sm font-semibold outline-none focus:ring-4 ${
                    isRTL ? "text-right" : "text-left"
                  }`}
                  style={{ borderColor: "rgba(0,0,0,0.12)" }}
                />
              </div>

              {/* Sort */}
              <div className={`flex items-center gap-2 ${isRTL ? "justify-start" : "justify-end"}`}>
                <div className="inline-flex items-center gap-2 rounded-full border px-4 py-3 text-sm font-extrabold"
                  style={{ borderColor: "rgba(0,0,0,0.12)" }}
                >
                  <SlidersHorizontal size={16} />
                  <select
                    value={sort}
                    onChange={(e) => setSort(e.target.value)}
                    className="bg-transparent outline-none font-extrabold"
                  >
                    <option value="default">{t("products.sort.default", { defaultValue: "Default sorting" })}</option>
                    <option value="az">{t("products.sort.az", { defaultValue: "Name: A to Z" })}</option>
                    <option value="za">{t("products.sort.za", { defaultValue: "Name: Z to A" })}</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Count */}
            <div className="mt-4 text-sm text-gray-600">
              {t("products.showing", { defaultValue: "Showing" })}{" "}
              <span className="font-black text-gray-900">{filtered.length}</span>{" "}
              {t("products.results", { defaultValue: "results" })}
            </div>

            {/* Cards */}
            <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {filtered.map((p) => (
                <ProductCard
                  key={p.id}
                  product={p}
                  onOpen={() => navigate(`/products/${p.id}`)}
                  isRTL={isRTL}
                />
              ))}
            </div>

            {filtered.length === 0 && (
              <div className="mt-8 rounded-3xl bg-gray-50 ring-1 ring-black/10 p-6 text-gray-600">
                {t("products.empty", { defaultValue: "No products found for this filter." })}
              </div>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}

function CategoryRow({ label, active, onClick, isRTL }) {
  return (
    <button
      onClick={onClick}
      className={`w-full rounded-2xl px-4 py-3 font-extrabold text-sm border transition mb-2 ${
        isRTL ? "text-right" : "text-left"
      }`}
      style={{
        background: active ? "rgba(8,143,143,0.10)" : "white",
        borderColor: active ? "rgba(8,143,143,0.35)" : "rgba(0,0,0,0.10)",
        color: active ? BRAND : "#111827",
      }}
    >
      {label}
    </button>
  );
}

function ProductCard({ product, onOpen, isRTL }) {
  return (
    <button
      onClick={onOpen}
      className="text-left rounded-3xl bg-white ring-1 ring-black/10 overflow-hidden shadow-sm hover:shadow-lg transition"
    >
      <div className="h-48 bg-gray-100 overflow-hidden">
        <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
      </div>

      <div className={`p-5 ${isRTL ? "text-right" : "text-left"}`}>
        <p className="text-lg font-black text-gray-900">{product.name}</p>
        <p className="mt-1 text-xs text-gray-500 font-bold">
          {(product.category || "Category")} • {(product.subcategory || "Sub")}
        </p>

        <p className="mt-3 text-sm text-gray-600 line-clamp-2">
          {product.shortDesc || product.description || ""}
        </p>

        <div className="mt-4 inline-flex items-center gap-2 text-sm font-extrabold" style={{ color: BRAND }}>
          View Details <ArrowUpRight size={16} />
        </div>
      </div>
    </button>
  );
}
