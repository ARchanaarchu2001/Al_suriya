import React, { useEffect, useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import ProductMegaMenu from "./ProductMegaMenu";

const BRAND = "#088F8F";

export default function Navbar() {
  const { t, i18n } = useTranslation();
  const dir = i18n.dir();
  const isRTL = dir === "rtl";

  const [openProducts, setOpenProducts] = useState(false);
  const productsRef = useRef(null);

  const location = useLocation();
  const navigate = useNavigate();

  // close menu on route change
  useEffect(() => {
    setOpenProducts(false);
  }, [location.pathname]);

  // click outside to close
  useEffect(() => {
    const onDown = (e) => {
      if (!productsRef.current) return;
      if (!productsRef.current.contains(e.target)) setOpenProducts(false);
    };
    window.addEventListener("mousedown", onDown);
    return () => window.removeEventListener("mousedown", onDown);
  }, []);

  const toggleLang = () => {
    const next = i18n.language === "en" ? "ar" : "en";
    i18n.changeLanguage(next);
    document.documentElement.dir = next === "ar" ? "rtl" : "ltr";
  };

  return (
    <header dir={dir} className="sticky top-0 z-[999] bg-white border-b border-black/10">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="font-black text-xl tracking-tight">
        <img src="/logo-1.png" alt="logo" className="h-12" />
        </Link>

        {/* Desktop Nav */}
        <nav className={`hidden md:flex items-center gap-7 ${isRTL ? "flex-row-reverse" : ""}`}>
          <Link className="font-semibold text-gray-700 hover:text-gray-900" to="/">
            {t("nav.home")}
          </Link>
           <Link className="font-semibold text-gray-700 hover:text-gray-900" to="/about">
            {t("nav.about")}
          </Link>

          {/* PRODUCTS with mega menu */}
         <div
  ref={productsRef}
  className="relative"
  onMouseEnter={() => setOpenProducts(true)}
  onMouseLeave={() => setOpenProducts(false)}
>
  
  <button
    onClick={() => setOpenProducts((p) => !p)}
    className="font-semibold text-gray-700 hover:text-gray-900 flex items-center gap-2"
  >
    {t("nav.products")}
    <span className={`transition ${openProducts ? "rotate-180" : ""}`}>▾</span>
  </button>

  {/* ✅ IMPORTANT: use top-full + pt-4 (no mt gap that breaks hover) */}
  <div
    className={`absolute left-1/2 -translate-x-1/2 top-full pt-4 w-[min(1100px,92vw)] ${
      openProducts ? "block" : "hidden"
    }`}
  >
    <ProductMegaMenu
      onNavigate={(url) => navigate(url)}
      onClose={() => setOpenProducts(false)}
    />
  </div>
</div>

<Link className="font-semibold text-gray-700 hover:text-gray-900" to="/services">
            {t("nav.services")}
          </Link>

          <Link className="font-semibold text-gray-700 hover:text-gray-900" to="/inspiration">
            {t("nav.inspiration")}
          </Link>

         

          <Link className="font-semibold text-gray-700 hover:text-gray-900" to="/contact">
            {t("nav.contact")}
          </Link>

          {/* Lang button */}
          <button
            onClick={toggleLang}
            className="px-4 py-2 rounded-full border font-bold text-sm"
            style={{ borderColor: `${BRAND}40`, color: BRAND }}
          >
            {i18n.language === "en" ? "العربية" : "English"}
          </button>

          {/* CTA */}
          <Link
            to="/contact"
            className="px-5 py-2.5 rounded-full font-extrabold text-white shadow-sm"
            style={{ background: BRAND }}
          >
            {t("nav.getQuote")}
          </Link>
        </nav>

        {/* Mobile simple */}
        <div className="md:hidden flex items-center gap-2">
          <button
            onClick={toggleLang}
            className="px-3 py-2 rounded-full border font-bold text-xs"
            style={{ borderColor: `${BRAND}40`, color: BRAND }}
          >
            {i18n.language === "en" ? "AR" : "EN"}
          </button>

          <button
            onClick={() => navigate("/products")}
            className="px-4 py-2 rounded-full font-extrabold text-white"
            style={{ background: BRAND }}
          >
            {t("nav.products")}
          </button>
        </div>
      </div>
    </header>
  );
}
