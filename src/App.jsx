// src/App.jsx
import React, { useEffect } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";

import HomePage from "./pages/HomePage";


import Navbar from "./components/Navbar";
import WhatsAppFloat from "./components/WhatsAppFloat";
import InspirationPage from "./pages/InspirationPage";
import Footer from "./components/Footer";
import FooterSimple from "./components/Footer";
import AboutPage from "./pages/AboutPage";
import ContactPage from "./pages/ContactPage";
import ServicePage from "./pages/ServicePage";
import NavbarAnimatedResponsive from "./components/NavbarAnimatedResponsive";
import ProductDetailsPage from "./pages/ProductDetailsPage";
import ProductsPage from "./pages/ProductsPage";


//import Footer from "./components/Footer";


// import ContactPage from "./pages/ContactPage";
// import AboutPage from "./pages/AboutPage";
// import PrivacyPolicyPage from "./pages/PrivacyPolicyPage";

// import ServicesPage from "./pages/ServicesPage";

/** Manage scroll + hash on first load and on route changes */
function ScrollManager() {
  const { pathname, search } = useLocation();

  useEffect(() => {
    // Make the browser stop restoring scroll positions on history nav
    if ("scrollRestoration" in history) {
      const prev = history.scrollRestoration;
      history.scrollRestoration = "manual";
      return () => {
        history.scrollRestoration = prev;
      };
    }
  }, []);

  useEffect(() => {
    // If we’re on the home page, strip any #hash so the browser
    // doesn’t auto-jump to a section (e.g., #services)
    if (window.location.pathname === "/" && window.location.hash) {
      history.replaceState(null, "", window.location.pathname + search);
    }
    // Always start at the top on route changes
    window.scrollTo({ top: 0, behavior: "auto" });
  }, [pathname, search]);

  return null;
}

export default function App() {
  const { i18n } = useTranslation();

  // Keep <html lang/dir> in sync with i18n
  useEffect(() => {
    const lang = i18n.language || "en";
    const dir = lang.startsWith("ar") ? "rtl" : "ltr";
    document.documentElement.lang = lang;
    document.documentElement.dir = dir;
  }, [i18n.language]);

  // First paint: if URL has a hash while we’re on "/", clear it and go to top
  useEffect(() => {
    if (window.location.pathname === "/" && window.location.hash) {
      history.replaceState(
        null,
        "",
        window.location.pathname + window.location.search
      );
    }
    window.scrollTo({ top: 0, behavior: "auto" });
  }, []);

  return (
    <BrowserRouter>
    
      {/* <Navbar /> */}
      <NavbarAnimatedResponsive/>

      {/* Handles scroll + hash on every route change */}
      {/* <ScrollManager /> */}

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/inspiration" element={<InspirationPage/>} />
        <Route path="/products/:category/:product" element={ <ProductsPage/>} />
        <Route path="/products/:id" element={<ProductDetailsPage />} />
        <Route path="/about" element={<AboutPage/>} />
        <Route path="/services" element={<ServicePage/>} />
        <Route path="/contact" element={<ContactPage />} />
        {/* 
       
        
        <Route path="/contact" element={<ContactPage/>} />
        <Route path="/privacy" element={<PrivacyPolicyPage />} /> */}

        {/* <Route path="/services" element={<ServicesPage />} /> */}
        
       
      </Routes>

      <WhatsAppFloat />
    <FooterSimple/>
    </BrowserRouter>
  );
}
