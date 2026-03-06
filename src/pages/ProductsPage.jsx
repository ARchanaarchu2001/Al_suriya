import React, { useMemo, useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate, useParams } from "react-router-dom";
import {
  Search,
  SlidersHorizontal,
  ArrowUpRight,
  ChevronDown,
  ChevronUp,
  X,
} from "lucide-react";

import { normalizeProducts } from "../utils/normalizeProducts";

const BRAND = "#088F8F";

export default function ProductsPage() {
  const { t, i18n } = useTranslation();
  const dir = i18n.dir();
  const isRTL = dir === "rtl";
  const navigate = useNavigate();
  const { category, subcategory } = useParams();

  const productsData = t("contact.products", { returnObjects: true }) || {};

  const items = useMemo(() => {
    const raw = Array.isArray(productsData.items) ? productsData.items : [];
    return normalizeProducts(raw);
  }, [productsData]);

  const sidebarCategories = useMemo(() => {
    const grouped = new Map();

    items.forEach((item) => {
      const catId = item.categoryId;
      const subId = item.subcategoryId;

      if (!catId) return;

      if (!grouped.has(catId)) {
        grouped.set(catId, {
          id: catId,
          name: item.category || catId,
          count: 0,
          childrenMap: new Map(),
        });
      }

      const cat = grouped.get(catId);
      cat.count += 1;

      if (subId && subId !== "other") {
        if (!cat.childrenMap.has(subId)) {
          cat.childrenMap.set(subId, {
            id: subId,
            name: item.subcategory || subId,
            count: 0,
          });
        }

        cat.childrenMap.get(subId).count += 1;
      }
    });

    return [
      {
        id: "all-product",
        name: t("contact.products.all", { defaultValue: "All Products" }),
        count: items.length,
      },
      ...Array.from(grouped.values()).map((cat) => ({
        id: cat.id,
        name: cat.name,
        count: cat.count,
        children: Array.from(cat.childrenMap.values()),
      })),
    ];
  }, [items, t]);

  const [selectedCatId, setSelectedCatId] = useState("all");
  const [selectedSubId, setSelectedSubId] = useState(null);
  const [selectedCatLabel, setSelectedCatLabel] = useState("");
  const [selectedSubLabel, setSelectedSubLabel] = useState("");
  const [openCat, setOpenCat] = useState(null);
  const [q, setQ] = useState("");
  const [sort, setSort] = useState("default");
  const [filtersOpen, setFiltersOpen] = useState(false);

  useEffect(() => {
    if (selectedCatId === "all") {
      setOpenCat(null);
      setSelectedSubId(null);
      setSelectedSubLabel("");
      return;
    }

    const found = sidebarCategories.find((c) => c.id === selectedCatId);
    if (found) setOpenCat(found.id);
  }, [selectedCatId, sidebarCategories]);

  useEffect(() => {
    if (!category) {
      setSelectedCatId("all");
      setSelectedSubId(null);
      setSelectedCatLabel("");
      setSelectedSubLabel("");
      setOpenCat(null);
      return;
    }

    const findCat = sidebarCategories.find(
      (c) => String(c.id || "").toLowerCase() === String(category).toLowerCase()
    );

    if (findCat) {
      setSelectedCatId(findCat.id);
      setSelectedCatLabel(findCat.name || "");
      setOpenCat(findCat.id);

      if (subcategory) {
        const findSub = (findCat.children || []).find(
          (s) =>
            String(s.id || "").toLowerCase() === String(subcategory).toLowerCase()
        );

        if (findSub) {
          setSelectedSubId(findSub.id);
          setSelectedSubLabel(findSub.name || "");
        } else {
          setSelectedSubId(null);
          setSelectedSubLabel("");
        }
      } else {
        setSelectedSubId(null);
        setSelectedSubLabel("");
      }
    } else {
      setSelectedCatId("all");
      setSelectedSubId(null);
      setSelectedCatLabel("");
      setSelectedSubLabel("");
      setOpenCat(null);
    }
  }, [category, subcategory, sidebarCategories]);

  const allCount =
    sidebarCategories?.find((x) => x.id === "all-product")?.count ?? items.length;

  const filtered = useMemo(() => {
    let list = [...items];

    if (selectedCatId !== "all") {
      list = list.filter((p) => String(p.categoryId) === String(selectedCatId));
    }

    if (selectedSubId) {
      list = list.filter((p) => String(p.subcategoryId) === String(selectedSubId));
    }

    if (q.trim()) {
      const s = q.toLowerCase();
      list = list.filter(
        (p) =>
          String(p.name || "").toLowerCase().includes(s) ||
          String(p.shortDesc || "").toLowerCase().includes(s) ||
          String(p.description || "").toLowerCase().includes(s) ||
          String(p.category || "").toLowerCase().includes(s) ||
          String(p.subcategory || "").toLowerCase().includes(s)
      );
    }

    if (sort === "az") {
      list.sort((a, b) => String(a.name || "").localeCompare(String(b.name || "")));
    }

    if (sort === "za") {
      list.sort((a, b) => String(b.name || "").localeCompare(String(a.name || "")));
    }

    return list;
  }, [items, selectedCatId, selectedSubId, q, sort]);

  const onSelectAll = () => {
    setSelectedCatId("all");
    setSelectedSubId(null);
    setSelectedCatLabel("");
    setSelectedSubLabel("");
    setOpenCat(null);
    setFiltersOpen(false);
    navigate("/products");
  };

  const onSelectCategory = (catObj) => {
    const id = catObj?.id || "all";
    setSelectedCatId(id);
    setSelectedSubId(null);
    setSelectedCatLabel(catObj?.name || "");
    setSelectedSubLabel("");
    setOpenCat((prev) => (prev === id ? null : id));
    setFiltersOpen(false);
    navigate(`/products/${id}`);
  };

  const onSelectSubcategory = (catObj, childObj) => {
    setSelectedCatId(catObj.id);
    setSelectedSubId(childObj.id);
    setSelectedCatLabel(catObj?.name || "");
    setSelectedSubLabel(childObj?.name || "");
    setOpenCat(catObj.id);
    setFiltersOpen(false);
    navigate(`/products/${catObj.id}/${childObj.id}`);
  };

  return (
    <main dir={dir} className="min-h-screen bg-white">
      <style>{`
        .pcard { position: relative; overflow: hidden; border-radius: 24px; }
        .pcard-img { transition: transform .45s cubic-bezier(.2,.8,.2,1); }
        @media (hover:hover) { .pcard:hover .pcard-img { transform: scale(1.08); } }

        .pcard-overlay {
          position: absolute; inset: 0;
          background: rgba(255,255,255,.92);
          backdrop-filter: blur(10px);
          transform: translateY(100%);
          transition: transform .45s cubic-bezier(.2,.8,.2,1);
          display: flex; align-items: flex-end;
          padding: 18px; pointer-events: none;
        }
        @media (hover:hover) {
          .pcard:hover .pcard-overlay { transform: translateY(0); pointer-events: auto; }
        }

        .pcard-overlay-content > * {
          opacity: 0; transform: translateY(8px);
          transition: opacity .35s ease, transform .35s ease;
        }
        @media (hover:hover) {
          .pcard:hover .pcard-overlay-content > * { opacity: 1; transform: translateY(0); }
          .pcard:hover .pcard-overlay-content > *:nth-child(1) { transition-delay: .05s; }
          .pcard:hover .pcard-overlay-content > *:nth-child(2) { transition-delay: .10s; }
          .pcard:hover .pcard-overlay-content > *:nth-child(3) { transition-delay: .14s; }
          .pcard:hover .pcard-overlay-content > *:nth-child(4) { transition-delay: .18s; }
        }
      `}</style>

      <section className="border-b border-black/10 bg-white">
        <div className="max-w-7xl mx-auto px-4 py-8 md:py-10">
          <div className={`${isRTL ? "text-right" : "text-left"}`}>
            <p className="text-xs font-black uppercase tracking-[0.22em] text-gray-500">
              {t("contact.products.badge", { defaultValue: "Products" })}
            </p>
            <h1 className="mt-2 text-3xl md:text-4xl font-black text-gray-900">
              {t("contact.products.title", { defaultValue: "All Products" })}
            </h1>
            <div
              className={`mt-4 h-[3px] w-24 rounded-full ${isRTL ? "ml-auto" : ""}`}
              style={{
                background: `linear-gradient(90deg, ${BRAND}, rgba(8,143,143,0.15))`,
              }}
            />
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 py-8 md:py-10">
        <div className="lg:hidden mb-5 flex flex-col gap-3">
          <button
            type="button"
            onClick={() => setFiltersOpen(true)}
            className="w-full rounded-2xl border px-4 py-3 font-extrabold text-sm flex items-center justify-between"
            style={{ borderColor: "rgba(0,0,0,0.12)" }}
          >
            <span className="flex items-center gap-2">
              <SlidersHorizontal size={16} />
              {t("contact.products.filters", { defaultValue: "Filters" })}
            </span>
            <span className="text-xs text-gray-500 font-black">
              {selectedCatId === "all"
                ? t("contact.products.all", { defaultValue: "All" })
                : `${selectedCatLabel}${selectedSubLabel ? ` • ${selectedSubLabel}` : ""}`}
            </span>
          </button>
        </div>

        <div className="grid lg:grid-cols-12 gap-6 lg:gap-8">
          <aside className="hidden lg:block lg:col-span-3">
            <Sidebar
              t={t}
              isRTL={isRTL}
              itemsLength={items.length}
              sidebarCategories={sidebarCategories}
              allCount={allCount}
              selectedCatId={selectedCatId}
              selectedSubId={selectedSubId}
              openCat={openCat}
              onSelectAll={onSelectAll}
              onSelectCategory={onSelectCategory}
              onSelectSubcategory={onSelectSubcategory}
            />
          </aside>

          {filtersOpen && (
            <div className="lg:hidden fixed inset-0 z-50">
              <button
                type="button"
                className="absolute inset-0 bg-black/40"
                onClick={() => setFiltersOpen(false)}
                aria-label="Close filters overlay"
              />
              <div
                className={`absolute top-0 h-full w-[92%] max-w-sm bg-white shadow-2xl ${
                  isRTL ? "right-0" : "left-0"
                }`}
              >
                <div className="p-4 border-b border-black/10 flex items-center justify-between">
                  <p className="font-black text-gray-900">
                    {t("contact.products.filters", { defaultValue: "Filters" })}
                  </p>
                  <button
                    type="button"
                    onClick={() => setFiltersOpen(false)}
                    className="p-2 rounded-xl hover:bg-black/5"
                    aria-label="Close filters"
                  >
                    <X size={18} />
                  </button>
                </div>
                <div className="p-4 overflow-auto h-[calc(100%-60px)]">
                  <Sidebar
                    t={t}
                    isRTL={isRTL}
                    itemsLength={items.length}
                    sidebarCategories={sidebarCategories}
                    allCount={allCount}
                    selectedCatId={selectedCatId}
                    selectedSubId={selectedSubId}
                    openCat={openCat}
                    onSelectAll={onSelectAll}
                    onSelectCategory={onSelectCategory}
                    onSelectSubcategory={onSelectSubcategory}
                    mobile
                  />
                </div>
              </div>
            </div>
          )}

          <div className="lg:col-span-9">
            <div className="flex flex-col md:flex-row md:items-center gap-3 md:gap-4 justify-between">
              <div className="relative w-full md:max-w-md">
                <Search
                  className={`absolute top-1/2 -translate-y-1/2 ${
                    isRTL ? "right-4" : "left-4"
                  }`}
                  size={18}
                />
                <input
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                  placeholder={t("contact.products.search", {
                    defaultValue: "Search products...",
                  })}
                  className={`w-full rounded-full border px-11 py-3 text-sm font-semibold outline-none focus:ring-4 ${
                    isRTL ? "text-right" : "text-left"
                  }`}
                  style={{ borderColor: "rgba(0,0,0,0.12)" }}
                />
              </div>

              <div
                className={`w-full md:w-auto flex items-center gap-2 ${
                  isRTL ? "justify-start" : "justify-end"
                }`}
              >
                <div
                  className="w-full md:w-auto inline-flex items-center gap-2 rounded-full border px-4 py-3 text-sm font-extrabold"
                  style={{ borderColor: "rgba(0,0,0,0.12)" }}
                >
                  <SlidersHorizontal size={16} />
                  <select
                    value={sort}
                    onChange={(e) => setSort(e.target.value)}
                    className="w-full bg-transparent outline-none font-extrabold"
                  >
                    <option value="default">
                      {t("contact.products.sort.default", {
                        defaultValue: "Default sorting",
                      })}
                    </option>
                    <option value="az">
                      {t("contact.products.sort.az", {
                        defaultValue: "Name: A to Z",
                      })}
                    </option>
                    <option value="za">
                      {t("contact.products.sort.za", {
                        defaultValue: "Name: Z to A",
                      })}
                    </option>
                  </select>
                </div>
              </div>
            </div>

            <div className="mt-4 text-sm text-gray-600 flex flex-wrap gap-2 items-center">
              <span>
                {t("contact.products.showing", { defaultValue: "Showing" })}{" "}
                <span className="font-black text-gray-900">{filtered.length}</span>{" "}
                {t("contact.products.results", { defaultValue: "results" })}
              </span>

              {selectedCatId !== "all" && (
                <span
                  className="px-3 py-1 rounded-full text-xs font-black"
                  style={{ background: "rgba(8,143,143,0.10)", color: BRAND }}
                >
                  {selectedCatLabel}
                  {selectedSubLabel ? ` • ${selectedSubLabel}` : ""}
                </span>
              )}
            </div>

            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
              {filtered.map((p) => (
                <ProductCard
                  key={p._key || p.id}
                  product={p}
                  onOpen={() => navigate(`/product/${p.id}`)}
                  isRTL={isRTL}
                  t={t}
                />
              ))}
            </div>

            {filtered.length === 0 && (
              <div className="mt-8 rounded-3xl bg-gray-50 ring-1 ring-black/10 p-6 text-gray-600">
                {t("contact.products.empty", {
                  defaultValue: "No products found for this filter.",
                })}
              </div>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}

function Sidebar({
  t,
  isRTL,
  itemsLength,
  sidebarCategories,
  allCount,
  selectedCatId,
  selectedSubId,
  openCat,
  onSelectAll,
  onSelectCategory,
  onSelectSubcategory,
  mobile = false,
}) {
  return (
    <div
      className={`${
        mobile ? "" : "sticky top-24"
      } rounded-3xl bg-white ring-1 ring-black/10 shadow-sm overflow-hidden`}
    >
      <div className="p-5 border-b border-black/10">
        <p className="text-sm font-black text-gray-900">
          {t("contact.products.sidebarTitle", {
            defaultValue: "Product Categories",
          })}
        </p>
        <p className="mt-1 text-xs text-gray-500">
          {t("contact.products.sidebarHint", {
            defaultValue: "Choose a category to filter.",
          })}
        </p>
      </div>

      <div className="p-3">
        <CategoryRow
          label={t("contact.products.all", { defaultValue: "All Products" })}
          count={typeof allCount === "number" ? allCount : itemsLength}
          active={selectedCatId === "all"}
          isRTL={isRTL}
          onClick={onSelectAll}
        />

        {sidebarCategories
          .filter((c) => c.id !== "all-product")
          .map((cat) => {
            const key = cat.id;
            const isActive = selectedCatId !== "all" && cat.id === selectedCatId;
            const hasChildren = Array.isArray(cat.children) && cat.children.length > 0;
            const isOpen = openCat === key && hasChildren;

            return (
              <div key={key} className="mb-2">
                <CategoryRow
                  label={cat.name}
                  count={cat.count}
                  active={isActive}
                  isRTL={isRTL}
                  onClick={() => onSelectCategory(cat)}
                  rightIcon={
                    hasChildren ? (
                      isOpen ? <ChevronUp size={16} /> : <ChevronDown size={16} />
                    ) : null
                  }
                />

                {isOpen && (
                  <div className={`mt-1 ${isRTL ? "pr-2" : "pl-2"}`}>
                    {cat.children.map((child) => {
                      const subActive = selectedSubId && child.id === selectedSubId;
                      return (
                        <SubCategoryRow
                          key={child.id}
                          label={child.name}
                          count={child.count}
                          active={subActive}
                          isRTL={isRTL}
                          onClick={() => onSelectSubcategory(cat, child)}
                        />
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
      </div>
    </div>
  );
}

function CategoryRow({ label, count, active, onClick, isRTL, rightIcon }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`w-full rounded-2xl px-4 py-3 font-extrabold text-sm border transition flex items-center justify-between ${
        isRTL ? "flex-row-reverse text-right" : "text-left"
      }`}
      style={{
        background: active ? "rgba(8,143,143,0.10)" : "white",
        borderColor: active ? "rgba(8,143,143,0.35)" : "rgba(0,0,0,0.10)",
        color: active ? BRAND : "#111827",
      }}
    >
      <span className="flex items-center gap-2">
        <span>{label}</span>
        {rightIcon && <span className="opacity-70">{rightIcon}</span>}
      </span>

      {typeof count === "number" && (
        <span
          className="min-w-[34px] h-7 px-2 inline-flex items-center justify-center rounded-full text-xs font-black"
          style={{
            background: active ? "rgba(8,143,143,0.18)" : "rgba(0,0,0,0.05)",
            color: active ? BRAND : "rgba(17,24,39,0.65)",
          }}
        >
          {count}
        </span>
      )}
    </button>
  );
}

function SubCategoryRow({ label, count, active, onClick, isRTL }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`w-full rounded-2xl px-4 py-2.5 font-bold text-sm border transition mb-2 flex items-center justify-between ${
        isRTL ? "flex-row-reverse text-right" : "text-left"
      }`}
      style={{
        background: active ? "rgba(8,143,143,0.08)" : "white",
        borderColor: active ? "rgba(8,143,143,0.25)" : "rgba(0,0,0,0.08)",
        color: active ? BRAND : "rgba(17,24,39,0.78)",
      }}
    >
      <span className="text-[13px]">{label}</span>

      {typeof count === "number" && (
        <span
          className="min-w-[30px] h-6 px-2 inline-flex items-center justify-center rounded-full text-[11px] font-black"
          style={{
            background: active ? "rgba(8,143,143,0.14)" : "rgba(0,0,0,0.04)",
            color: active ? BRAND : "rgba(17,24,39,0.55)",
          }}
        >
          {count}
        </span>
      )}
    </button>
  );
}

function ProductCard({ product, onOpen, isRTL, t }) {
  return (
    <div
      role="button"
      tabIndex={0}
      onClick={onOpen}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") onOpen();
      }}
      className={`pcard bg-white ring-1 ring-black/10 shadow-sm hover:shadow-lg transition cursor-pointer ${
        isRTL ? "text-right" : "text-left"
      }`}
    >
      <div className="h-52 sm:h-56 bg-gray-100 overflow-hidden relative">
        <img
          src={product.image || product.images?.[0]}
          alt={product.name}
          className="pcard-img w-full h-full object-cover"
          loading="lazy"
          onError={(e) => {
            e.currentTarget.src =
              "https://images.unsplash.com/photo-1615799998603-7c6270a45196?w=1600&q=80";
          }}
        />

        <div className="pcard-overlay">
          <div className={`pcard-overlay-content w-full ${isRTL ? "text-right" : "text-left"}`}>
            <p className="text-lg font-black text-gray-900">{product.name}</p>
            <p className="mt-1 text-xs text-gray-600 font-bold">
              {(product.category ||
                t("contact.products.category", { defaultValue: "Category" }))}{" "}
              •{" "}
              {(product.subcategory ||
                t("contact.products.subcategory", { defaultValue: "Sub" }))}
            </p>
            <p className="mt-2 text-sm text-gray-700 line-clamp-3">
              {product.shortDesc || product.description || ""}
            </p>

            <button
              type="button"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                onOpen();
              }}
              className="mt-4 inline-flex items-center gap-2 text-sm font-extrabold hover:gap-3 transition-all"
              style={{ color: BRAND }}
            >
              {t("contact.products.viewDetails", {
                defaultValue: "View Details",
              })}{" "}
              <ArrowUpRight size={16} />
            </button>
          </div>
        </div>
      </div>

      <div className={`p-5 ${isRTL ? "text-right" : "text-left"}`}>
        <p className="text-lg font-black text-gray-900">{product.name}</p>
        <p className="mt-1 text-xs text-gray-500 font-bold">
          {(product.category ||
            t("contact.products.category", { defaultValue: "Category" }))}{" "}
          •{" "}
          {(product.subcategory ||
            t("contact.products.subcategory", { defaultValue: "Sub" }))}
        </p>
        <p className="mt-3 text-sm text-gray-600 line-clamp-2">
          {product.shortDesc || product.description || ""}
        </p>
      </div>
    </div>
  );
}