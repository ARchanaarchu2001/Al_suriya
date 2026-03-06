// src/utils/normalizeProducts.js

const slugify = (s) =>
  String(s || "")
    .toLowerCase()
    .trim()
    .replace(/\s+/g, "-")
    .replace(/[^\w\u0600-\u06FF-]+/g, "");

// ✅ category name -> stable categoryId
const CATEGORY_ID_MAP = {
  // Marble
  marble: "marble",
  "marble": "marble",
  "الرخام": "marble",
  "رخام": "marble",

  // Travertine
  travertine: "travertine",
  "travertine": "travertine",
  "الترافرتين": "travertine",
  "ترافرتين": "travertine",

  // Onyx
  onyx: "onyx",
  "onyx": "onyx",
  "الأونيكس": "onyx",
  "أونيكس": "onyx",

  // Limestone
  limestone: "limestone",
  "limestone": "limestone",
  "الحجر الجيري": "limestone",
  "حجر جيري": "limestone",

  // Granite
  granite: "granite",
  "granite": "granite",
  "الجرانيت": "granite",
  "جرانيت": "granite",

  // Additional Products
  "additional products": "additional-products",
  "additional-products": "additional-products",
  "منتجات إضافية": "additional-products",
  "منتجات اضافية": "additional-products",
};

// ✅ subcategory name -> stable subcategoryId
const SUBCATEGORY_ID_MAP = {
  // Marble EN
  "grey marble": "marble-grey",
  "gray marble": "marble-grey",
  "black marble": "marble-black",
  "white marble": "marble-white",
  "beige marble": "marble-beige",
  "blue marble": "marble-blue",
  "brown marble": "marble-brown",
  "cream marble collection": "marble-cream-collection",
  "green marble": "marble-green",
  "orange marble": "marble-orange",
  "pink marble": "marble-pink",
  "red marble": "marble-red",
  "yellow marble": "marble-yellow",

  // Marble AR
  "رخام رمادي": "marble-grey",
  "رخام أسود": "marble-black",
  "رخام أسود": "marble-black",
  "رخام أبيض": "marble-white",
  "رخام أبيض": "marble-white",
  "رخام بيج": "marble-beige",
  "رخام أزرق": "marble-blue",
  "رخام ازرق": "marble-blue",
  "رخام بني": "marble-brown",
  "مجموعة الرخام الكريمي": "marble-cream-collection",
  "رخام أخضر": "marble-green",
  "رخام اخضر": "marble-green",
  "رخام برتقالي": "marble-orange",
  "رخام وردي": "marble-pink",
  "رخام أحمر": "marble-red",
  "رخام احمر": "marble-red",
  "رخام أصفر": "marble-yellow",
  "رخام اصفر": "marble-yellow",

  // Travertine EN
  "silver travertine": "travertine-silver",
  "white travertine": "travertine-white",
  "beige travertine": "travertine-beige",
  "brown travertine": "travertine-brown",
  "cream travertine": "travertine-cream",
  "yellow travertine": "travertine-yellow",
  "red travertine": "travertine-red",

  // Travertine AR
  "ترافرتين فضي": "travertine-silver",
  "ترافرتين أبيض": "travertine-white",
  "ترافرتين أبيض": "travertine-white",
  "ترافرتين بيج": "travertine-beige",
  "ترافرتين بني": "travertine-brown",
  "ترافرتين كريمي": "travertine-cream",
  "ترافرتين أصفر": "travertine-yellow",
  "ترافرتين اصفر": "travertine-yellow",
  "ترافرتين أحمر": "travertine-red",
  "ترافرتين احمر": "travertine-red",

  // Onyx EN
  "blue onyx": "onyx-blue",
  "brown onyx": "onyx-brown",
  "green onyx": "onyx-green",
  "gray onyx": "onyx-gray",
  "grey onyx": "onyx-gray",
  "honey onyx": "onyx-honey",
  "multicolor onyx": "onyx-multicolor",
  "orange onyx": "onyx-orange",
  "pink onyx": "onyx-pink",
  "red onyx": "onyx-red",
  "white onyx": "onyx-white",

  // Onyx AR
  "أونيكس أزرق": "onyx-blue",
  "أونيكس ازرق": "onyx-blue",
  "أونيكس بني": "onyx-brown",
  "أونيكس أخضر": "onyx-green",
  "أونيكس اخضر": "onyx-green",
  "أونيكس رمادي": "onyx-gray",
  "أونيكس عسلي": "onyx-honey",
  "أونيكس متعدد الألوان": "onyx-multicolor",
  "أونيكس متعدد الالوان": "onyx-multicolor",
  "أونيكس برتقالي": "onyx-orange",
  "أونيكس وردي": "onyx-pink",
  "أونيكس أحمر": "onyx-red",
  "أونيكس احمر": "onyx-red",
  "أونيكس أبيض": "onyx-white",
  "أونيكس أبيض": "onyx-white",

  // Limestone EN
  "grey limestone": "limestone-grey",
  "gray limestone": "limestone-grey",
  "cream limestone": "limestone-cream",
  "white limestone": "limestone-white",

  // Limestone AR
  "حجر جيري رمادي": "limestone-grey",
  "حجر جيري كريمي": "limestone-cream",
  "حجر جيري أبيض": "limestone-white",
  "حجر جيري أبيض": "limestone-white",

  // Granite EN
  "black granite": "granite-black",
  "blue granite": "granite-blue",
  "chocolate granite": "granite-chocolate",
  "green granite": "granite-green",
  "grey granite": "granite-grey",
  "gray granite": "granite-grey",
  "orange granite": "granite-orange",
  "red granite": "granite-red",
  "white granite": "granite-white",

  // Granite AR
  "جرانيت أسود": "granite-black",
  "جرانيت أسود": "granite-black",
  "جرانيت أزرق": "granite-blue",
  "جرانيت ازرق": "granite-blue",
  "جرانيت شوكولاتة": "granite-chocolate",
  "جرانيت أخضر": "granite-green",
  "جرانيت اخضر": "granite-green",
  "جرانيت رمادي": "granite-grey",
  "جرانيت برتقالي": "granite-orange",
  "جرانيت أحمر": "granite-red",
  "جرانيت احمر": "granite-red",
  "جرانيت أبيض": "granite-white",
  "جرانيت أبيض": "granite-white",

  // Additional Products EN
  "mosaic tile": "mosaic-tile",
  "tumbled stone": "tumbled-stone",
  "boulder stone": "boulder-stone",
  "cubic stone": "cubic-stone",
  "landscape stone": "landscape-stone",
  "pebble stone": "pebble-stone",

  // Additional Products AR
  "بلاط موزاييك": "mosaic-tile",
  "حجر معتق": "tumbled-stone",
  "حجر بولدر": "boulder-stone",
  "حجر مكعب": "cubic-stone",
  "حجر تنسيق حدائق": "landscape-stone",
  "حجر حصى": "pebble-stone",
};

const ensureArray = (v) => (Array.isArray(v) ? v.filter(Boolean) : []);

const isBadId = (v) => {
  const s = String(v || "").trim().toLowerCase();
  return !s || s === "other" || s === "unknown" || s === "misc";
};

function getCategoryId(item) {
  const rawCategoryId = String(item.categoryId || "").trim();
  if (!isBadId(rawCategoryId)) return rawCategoryId;

  const categoryText = String(item.category || "").trim();
  const lower = categoryText.toLowerCase();

  return (
    CATEGORY_ID_MAP[categoryText] ||
    CATEGORY_ID_MAP[lower] ||
    CATEGORY_ID_MAP[slugify(lower)] ||
    "other"
  );
}

function getSubcategoryId(item, categoryId) {
  const rawSubcategoryId = String(item.subcategoryId || "").trim();
  if (!isBadId(rawSubcategoryId)) return rawSubcategoryId;

  const subcategoryText = String(item.subcategory || "").trim();
  const lower = subcategoryText.toLowerCase();

  const mapped =
    SUBCATEGORY_ID_MAP[subcategoryText] ||
    SUBCATEGORY_ID_MAP[lower] ||
    SUBCATEGORY_ID_MAP[slugify(lower)];

  if (mapped) return mapped;

  const subSlug = slugify(lower);
  if (!subSlug) return "other";

  const catSlug = slugify(categoryId);

  if (subSlug.startsWith(`${catSlug}-`)) return subSlug;
  return `${catSlug}-${subSlug}`;
}

export function normalizeProducts(rawItems = []) {
  const seen = new Set();
  const normalized = [];

  for (const item of rawItems) {
    if (!item?.id) continue;

    // ✅ remove duplicate ids
    if (seen.has(item.id)) continue;
    seen.add(item.id);

    const categoryId = getCategoryId(item);
    const subcategoryId = getSubcategoryId(item, categoryId);

    normalized.push({
      ...item,
      categoryId,
      subcategoryId,
      tags: ensureArray(item.tags),
      images: ensureArray(item.images?.length ? item.images : item.image ? [item.image] : []),
    });
  }

  return normalized;
}