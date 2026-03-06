import React, { useEffect, useMemo, useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

import ProductMegaMenu from "./ProductMegaMenu";
import MobileProductsMenuPanel from "./MobileProductsMenuPanel";

const BRAND = "#088F8F";

const NAV_LINKS = [
  { key: "home", to: "/" },
  { key: "about", to: "/about" },
  { key: "products", to: "/products" },
  { key: "services", to: "/services" },
  { key: "inspiration", to: "/inspiration" },
  { key: "contact", to: "/contact" },
];

export default function NavbarAnimatedResponsive() {
  const { t, i18n } = useTranslation();
  const dir = i18n.dir();
  const isRTL = dir === "rtl";

  const location = useLocation();
  const navigate = useNavigate();

  const [scrolled, setScrolled] = useState(false);

  // Desktop products mega
  const [openProducts, setOpenProducts] = useState(false);
  const productsRef = useRef(null);

  // Mobile drawer
  const [mobileOpen, setMobileOpen] = useState(false);
  const drawerRef = useRef(null);

  // i18n categories
  const rawCategories = t("productMegaMenu.categories", { returnObjects: true });
  const categories = useMemo(
    () => (Array.isArray(rawCategories) ? rawCategories : []),
    [rawCategories]
  );

  // close on route change
  useEffect(() => {
    setOpenProducts(false);
    setMobileOpen(false);
  }, [location.pathname]);

  // desktop click outside mega
  useEffect(() => {
    const onDown = (e) => {
      if (!productsRef.current) return;
      if (!productsRef.current.contains(e.target)) setOpenProducts(false);
    };
    window.addEventListener("mousedown", onDown);
    return () => window.removeEventListener("mousedown", onDown);
  }, []);

  // scroll blur
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // mobile: outside + esc
  useEffect(() => {
    if (!mobileOpen) return;

    const onDown = (e) => {
      if (!drawerRef.current) return;
      if (!drawerRef.current.contains(e.target)) setMobileOpen(false);
    };

    const onKey = (e) => {
      if (e.key === "Escape") setMobileOpen(false);
    };

    window.addEventListener("mousedown", onDown);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("mousedown", onDown);
      window.removeEventListener("keydown", onKey);
    };
  }, [mobileOpen]);

  // lock body scroll
  useEffect(() => {
    if (mobileOpen) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "";
    return () => (document.body.style.overflow = "");
  }, [mobileOpen]);

  const toggleLang = () => {
    const next = i18n.language === "en" ? "ar" : "en";
    i18n.changeLanguage(next);
    document.documentElement.dir = next === "ar" ? "rtl" : "ltr";
  };

  const isActive = (to) => location.pathname === to;

  return (
    <>
      <motion.header
        dir={dir}
        initial={{ y: -10, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        className="sticky top-0 z-[999] border-b border-black/10"
        style={{
          background: scrolled ? "rgba(255,255,255,0.88)" : "white",
          backdropFilter: scrolled ? "blur(10px)" : "none",
          WebkitBackdropFilter: scrolled ? "blur(10px)" : "none",
          boxShadow: scrolled ? "0 10px 30px rgba(0,0,0,0.05)" : "none",
        }}
      >
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          {/* Logo */}
          <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
            <Link to="/" className="font-black text-xl tracking-tight">
              <img src="/logo-1.png" alt="logo" className="h-12" />
            </Link>
          </motion.div>

          {/* Desktop */}
          <nav
            className={`hidden md:flex items-center gap-7 ${
              isRTL ? "flex-row-reverse" : ""
            }`}
          >
            <DesktopNavItem to="/" label={t("nav.home")} active={isActive("/")} />
            <DesktopNavItem
              to="/about"
              label={t("nav.about")}
              active={isActive("/about")}
            />

            {/* Products mega */}
            <div
              ref={productsRef}
              className="relative"
              onMouseEnter={() => setOpenProducts(true)}
              onMouseLeave={() => setOpenProducts(false)}
            >
              <motion.button
                onClick={() => setOpenProducts((p) => !p)}
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.98 }}
                className="font-semibold text-gray-700 hover:text-gray-900 flex items-center gap-2"
              >
                {t("nav.products")}
                <motion.span
                  animate={{ rotate: openProducts ? 180 : 0 }}
                  transition={{ duration: 0.2 }}
                  className="inline-block"
                >
                  ▾
                </motion.span>
              </motion.button>

              <AnimatePresence>
                {openProducts && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.99 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.99 }}
                    transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute left-1/2 -translate-x-1/2 top-full pt-4 w-[min(1100px,92vw)]"
                  >
                    <div className="rounded-3xl bg-white shadow-xl ring-1 ring-black/10 overflow-hidden">
                      <ProductMegaMenu
                        onNavigate={(url) => navigate(url)}
                        onClose={() => setOpenProducts(false)}
                      />
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <DesktopNavItem
              to="/services"
              label={t("nav.services")}
              active={isActive("/services")}
            />
            <DesktopNavItem
              to="/inspiration"
              label={t("nav.inspiration")}
              active={isActive("/inspiration")}
            />
            <DesktopNavItem
              to="/contact"
              label={t("nav.contact")}
              active={isActive("/contact")}
            />

            {/* Lang */}
            <motion.button
              onClick={toggleLang}
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.98 }}
              className="px-4 py-2 rounded-full border font-bold text-sm"
              style={{ borderColor: `${BRAND}40`, color: BRAND }}
            >
              {i18n.language === "en" ? "العربية" : "English"}
            </motion.button>

            {/* CTA */}
            <motion.div whileHover={{ y: -1 }} whileTap={{ scale: 0.98 }}>
              <Link
                to="/contact"
                className="px-5 py-2.5 rounded-full font-extrabold text-white shadow-sm inline-flex"
                style={{ background: BRAND }}
              >
                {t("nav.getQuote")}
              </Link>
            </motion.div>
          </nav>

          {/* Mobile */}
          <div className="md:hidden flex items-center gap-2">
            <motion.button
              onClick={toggleLang}
              whileTap={{ scale: 0.96 }}
              className="px-3 py-2 rounded-full border font-bold text-xs"
              style={{ borderColor: `${BRAND}40`, color: BRAND }}
            >
              {i18n.language === "en" ? "AR" : "EN"}
            </motion.button>

            <motion.button
              onClick={() => setMobileOpen(true)}
              whileTap={{ scale: 0.96 }}
              className="w-11 h-11 rounded-full grid place-items-center ring-1 ring-black/10"
            >
              <Menu />
            </motion.button>
          </div>
        </div>
      </motion.header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            {/* overlay */}
            <motion.div
              className="fixed inset-0 z-[999] bg-black/40"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            />

            {/* drawer */}
            <motion.aside
              ref={drawerRef}
              dir={dir}
              className={`fixed top-0 ${
                isRTL ? "right-0" : "left-0"
              } z-[1000] h-full w-[94vw] max-w-[420px] bg-white shadow-2xl`}
              initial={{ x: isRTL ? 40 : -40, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: isRTL ? 40 : -40, opacity: 0 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            >
              {/* top */}
              <div className="h-16 px-4 flex items-center justify-between border-b border-black/10">
                <img src="/logo-1.png" alt="logo" className="h-10" />
                <motion.button
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setMobileOpen(false)}
                  className="w-11 h-11 rounded-full grid place-items-center ring-1 ring-black/10"
                >
                  <X />
                </motion.button>
              </div>

              {/* ✅ SCROLLABLE BODY (FIX) */}
              <div className="h-[calc(100vh-64px)] overflow-y-auto p-4 space-y-3">
                <MobileLink
                  to="/"
                  label={t("nav.home")}
                  active={isActive("/")}
                  onGo={() => setMobileOpen(false)}
                  isRTL={isRTL}
                />
                <MobileLink
                  to="/about"
                  label={t("nav.about")}
                  active={isActive("/about")}
                  onGo={() => setMobileOpen(false)}
                  isRTL={isRTL}
                />

                {/* ✅ Products panel */}
                <MobileProductsMenuPanel
                  categories={categories}
                  title={t("productMegaMenu.title")}
                  subTitle={t("productMegaMenu.subTitle")}
                  viewMore={t("productMegaMenu.viewMore")}
                  onNavigate={(url) => {
                    navigate(url);
                    setMobileOpen(false);
                  }}
                />

                <MobileLink
                  to="/services"
                  label={t("nav.services")}
                  active={isActive("/services")}
                  onGo={() => setMobileOpen(false)}
                  isRTL={isRTL}
                />
                <MobileLink
                  to="/inspiration"
                  label={t("nav.inspiration")}
                  active={isActive("/inspiration")}
                  onGo={() => setMobileOpen(false)}
                  isRTL={isRTL}
                />
                <MobileLink
                  to="/contact"
                  label={t("nav.contact")}
                  active={isActive("/contact")}
                  onGo={() => setMobileOpen(false)}
                  isRTL={isRTL}
                />

                <motion.button
                  whileTap={{ scale: 0.98 }}
                  onClick={() => {
                    navigate("/contact");
                    setMobileOpen(false);
                  }}
                  className="w-full px-5 py-3 rounded-2xl font-extrabold text-white"
                  style={{ background: BRAND }}
                >
                  {t("nav.getQuote")}
                </motion.button>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

function DesktopNavItem({ to, label, active }) {
  return (
    <motion.div whileHover={{ y: -1 }} whileTap={{ scale: 0.98 }} className="relative">
      <Link
        to={to}
        className={`font-semibold transition ${
          active ? "text-gray-900" : "text-gray-700 hover:text-gray-900"
        }`}
      >
        {label}
      </Link>
      <motion.div
        className="absolute -bottom-2 left-0 h-[2px] rounded-full"
        animate={{ width: active ? "100%" : "0%", opacity: active ? 1 : 0 }}
        transition={{ duration: 0.22 }}
        style={{ background: BRAND }}
      />
    </motion.div>
  );
}

function MobileLink({ to, label, active, onGo, isRTL }) {
  return (
    <motion.div whileTap={{ scale: 0.99 }}>
      <Link
        to={to}
        onClick={onGo}
        className={`w-full block rounded-2xl px-4 py-3 font-extrabold ring-1 ring-black/10 ${
          active ? "bg-gray-50 text-gray-900" : "bg-white text-gray-800"
        } ${isRTL ? "text-right" : "text-left"}`}
      >
        {label}
      </Link>
    </motion.div>
  );
}
