// src/components/navbar/DesktopNavbar.jsx
import React, { useEffect, useMemo, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, Search, ShoppingBag, Heart, Sparkles } from "lucide-react";

/**
 * Animated White + Teal (#088f8f) Desktop Navbar
 * - White background with subtle gradient
 * - Teal accents (#088f8f) with glow effects
 * - Floating active indicator with particle effects
 * - Magnetic hover interactions
 * - Animated gradient borders
 * - Shimmer effects on hover
 */
export default function DesktopNavbar({
  logoSrc,
  navItems,
  activeItem,
  onNavClick,
  t,
  i18n,
  isRTL,
  barHeight = 80,
  onToggleLanguage,
  serviceItems = [],
  onServiceClick,
}) {
  const TEAL = "#088f8f";
  const TEAL_LIGHT = "#0aafaf";
  const TEAL_DARK = "#066f6f";

  const languageIsArabic = i18n.language?.startsWith("ar");

  const [open, setOpen] = useState(null);
  const [hoveredItem, setHoveredItem] = useState(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const navRef = useRef(null);

  // Track mouse position for magnetic effect
  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  // Close on click outside
  useEffect(() => {
    const onDown = (e) => {
      if (!navRef.current) return;
      if (!navRef.current.contains(e.target)) setOpen(null);
    };
    window.addEventListener("pointerdown", onDown);
    return () => window.removeEventListener("pointerdown", onDown);
  }, []);

  // Close on escape
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && setOpen(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const isServicesOpen = open === "services" && serviceItems.length > 0;
  const menuItems = useMemo(() => navItems || [], [navItems]);

  return (
    <div
      className="w-full relative overflow-hidden"
      style={{
        height: barHeight,
        background: "linear-gradient(180deg, #ffffff 0%, #fafafa 100%)",
      }}
    >
      {/* Animated gradient line at top */}
      <motion.div
        className="absolute top-0 left-0 right-0 h-[3px]"
        style={{
          background: `linear-gradient(90deg, ${TEAL} 0%, ${TEAL_LIGHT} 50%, ${TEAL} 100%)`,
          backgroundSize: "200% 100%",
        }}
        animate={{
          backgroundPosition: ["0% 0%", "100% 0%"],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: "linear",
        }}
      />

      {/* Floating particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(5)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 rounded-full"
            style={{
              background: TEAL,
              left: `${20 + i * 20}%`,
              opacity: 0.15,
            }}
            animate={{
              y: [0, -100, 0],
              opacity: [0, 0.3, 0],
            }}
            transition={{
              duration: 4 + i,
              repeat: Infinity,
              delay: i * 0.8,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      <div className="max-w-7xl mx-auto h-full px-6 flex items-center justify-between gap-6 relative z-10">
        {/* LEFT: Logo with pulse animation */}
        <motion.button
          type="button"
          onClick={() => onNavClick("home")}
          className="flex items-center gap-3 relative group"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          aria-label="Go Home"
        >
          {/* Glow effect behind logo */}
          <motion.div
            className="absolute inset-0 rounded-full blur-xl opacity-0 group-hover:opacity-100"
            style={{ background: TEAL }}
            animate={{
              scale: [1, 1.2, 1],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
          
          <img
            src={logoSrc}
            alt="Logo"
            className="h-14 w-auto object-contain relative z-10"
          />
          
          {/* Sparkle effect */}
          <motion.div
            className="absolute -top-1 -right-1 opacity-0 group-hover:opacity-100"
            initial={{ scale: 0, rotate: 0 }}
            whileHover={{ scale: 1, rotate: 180 }}
            transition={{ duration: 0.3 }}
          >
            <Sparkles size={16} style={{ color: TEAL }} />
          </motion.div>
        </motion.button>

        {/* CENTER: Links with magnetic hover */}
        <nav
          ref={navRef}
          dir={isRTL ? "rtl" : "ltr"}
          className="hidden lg:flex items-center justify-center gap-1 flex-1"
        >
          {menuItems.map((item, idx) => {
            const active = activeItem === item;
            const isServices = item === "services" && serviceItems.length > 0;
            const isHovered = hoveredItem === item;

            return (
              <div key={item} className="relative">
                <motion.button
                  type="button"
                  onClick={() => {
                    if (isServices) {
                      setOpen((p) => (p === "services" ? null : "services"));
                      return;
                    }
                    setOpen(null);
                    onNavClick(item);
                  }}
                  onMouseEnter={() => {
                    setHoveredItem(item);
                    if (isServices) setOpen("services");
                  }}
                  onMouseLeave={() => {
                    setHoveredItem(null);
                  }}
                  className="relative px-5 py-3 rounded-2xl text-[13px] font-bold uppercase tracking-[0.12em] text-[#111] transition-all overflow-hidden"
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.1 }}
                >
                  {/* Animated gradient background on hover */}
                  <motion.div
                    className="absolute inset-0 rounded-2xl opacity-0"
                    style={{
                      background: `linear-gradient(135deg, ${TEAL}15 0%, ${TEAL_LIGHT}25 100%)`,
                    }}
                    animate={{
                      opacity: isHovered || active ? 1 : 0,
                    }}
                    transition={{ duration: 0.3 }}
                  />

                  {/* Shimmer effect on hover */}
                  {isHovered && (
                    <motion.div
                      className="absolute inset-0 rounded-2xl"
                      style={{
                        background: `linear-gradient(90deg, transparent 0%, ${TEAL}40 50%, transparent 100%)`,
                      }}
                      initial={{ x: "-100%" }}
                      animate={{ x: "100%" }}
                      transition={{
                        duration: 1.5,
                        repeat: Infinity,
                        ease: "linear",
                      }}
                    />
                  )}

                  {/* Border glow for active */}
                  {active && (
                    <motion.div
                      className="absolute inset-0 rounded-2xl"
                      style={{
                        border: `2px solid ${TEAL}`,
                        boxShadow: `0 0 20px ${TEAL}40`,
                      }}
                      animate={{
                        boxShadow: [
                          `0 0 20px ${TEAL}40`,
                          `0 0 30px ${TEAL}60`,
                          `0 0 20px ${TEAL}40`,
                        ],
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                    />
                  )}

                  <span className="relative z-10 inline-flex items-center gap-1.5">
                    {t(`nav.${item}`)}
                    {isServices && (
                      <motion.div
                        animate={{ rotate: isServicesOpen ? 180 : 0 }}
                        transition={{ duration: 0.3 }}
                      >
                        <ChevronDown size={16} className="opacity-70" />
                      </motion.div>
                    )}
                  </span>

                  {/* Floating active indicator */}
                  {active && (
                    <motion.div
                      layoutId="nav-active-pill"
                      className="absolute left-1/2 -translate-x-1/2 -bottom-2 flex items-center gap-1"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    >
                      <motion.span
                        className="h-1.5 w-1.5 rounded-full"
                        style={{ background: TEAL }}
                        animate={{
                          scale: [1, 1.3, 1],
                          opacity: [0.8, 1, 0.8],
                        }}
                        transition={{
                          duration: 1.5,
                          repeat: Infinity,
                          ease: "easeInOut",
                        }}
                      />
                      <motion.span
                        className="h-1 w-8 rounded-full"
                        style={{ background: TEAL }}
                        layoutId="nav-underline"
                      />
                      <motion.span
                        className="h-1.5 w-1.5 rounded-full"
                        style={{ background: TEAL }}
                        animate={{
                          scale: [1, 1.3, 1],
                          opacity: [0.8, 1, 0.8],
                        }}
                        transition={{
                          duration: 1.5,
                          repeat: Infinity,
                          ease: "easeInOut",
                          delay: 0.75,
                        }}
                      />
                    </motion.div>
                  )}
                </motion.button>

                {/* SERVICES DROPDOWN with animations */}
                <AnimatePresence>
                  {isServices && isServicesOpen && (
                    <motion.div
                      key="services-dd"
                      initial={{ opacity: 0, y: 20, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 20, scale: 0.95 }}
                      transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                      className="absolute left-1/2 -translate-x-1/2 top-full mt-6 w-[360px] rounded-3xl bg-white overflow-hidden z-[999]"
                      style={{
                        boxShadow: `0 25px 50px -12px ${TEAL}30, 0 0 0 1px ${TEAL}20`,
                      }}
                      onMouseLeave={() => setOpen(null)}
                    >
                      {/* Animated gradient border */}
                      <motion.div
                        className="h-[3px] w-full"
                        style={{
                          background: `linear-gradient(90deg, ${TEAL} 0%, ${TEAL_LIGHT} 50%, ${TEAL} 100%)`,
                          backgroundSize: "200% 100%",
                        }}
                        animate={{
                          backgroundPosition: ["0% 0%", "100% 0%"],
                        }}
                        transition={{
                          duration: 2,
                          repeat: Infinity,
                          ease: "linear",
                        }}
                      />

                      <div className="p-3">
                        {serviceItems.map((s, i) => {
                          const label =
                            (s.labelKey && t(s.labelKey)) ||
                            s.fallbackLabel ||
                            s.key;

                          return (
                            <motion.button
                              key={s.key}
                              type="button"
                              onClick={() => {
                                setOpen(null);
                                onServiceClick?.(s.slug);
                              }}
                              className="w-full text-left px-4 py-3.5 rounded-2xl text-sm text-[#111] transition-all relative overflow-hidden group"
                              initial={{ opacity: 0, x: -20 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: i * 0.05 }}
                              whileHover={{ x: 4 }}
                            >
                              {/* Hover background with shimmer */}
                              <motion.div
                                className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100"
                                style={{
                                  background: `linear-gradient(135deg, ${TEAL}10 0%, ${TEAL_LIGHT}15 100%)`,
                                }}
                                transition={{ duration: 0.2 }}
                              />

                              {/* Shimmer on hover */}
                              <motion.div
                                className="absolute inset-0 opacity-0 group-hover:opacity-100"
                                style={{
                                  background: `linear-gradient(90deg, transparent 0%, ${TEAL}20 50%, transparent 100%)`,
                                }}
                                initial={{ x: "-100%" }}
                                whileHover={{ x: "100%" }}
                                transition={{ duration: 0.6 }}
                              />

                              <div className="flex items-center justify-between relative z-10">
                                <span className="font-semibold">{label}</span>
                                <motion.div
                                  className="flex items-center gap-1"
                                  whileHover={{ x: 3 }}
                                >
                                  <motion.span
                                    className="h-2 w-2 rounded-full"
                                    style={{ background: TEAL }}
                                    animate={{
                                      scale: [1, 1.2, 1],
                                    }}
                                    transition={{
                                      duration: 2,
                                      repeat: Infinity,
                                      delay: i * 0.2,
                                    }}
                                  />
                                  <span className="text-xs opacity-0 group-hover:opacity-100 transition-opacity">
                                    →
                                  </span>
                                </motion.div>
                              </div>
                            </motion.button>
                          );
                        })}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </nav>

        {/* RIGHT: CTA + Language with animations */}
        <div className="flex items-center gap-3">
          {/* Animated CTA Button */}
          <motion.a
            href="/contact"
            className="hidden md:inline-flex items-center justify-center px-6 py-3 rounded-2xl text-sm font-bold uppercase tracking-wider text-white relative overflow-hidden group"
            style={{ background: TEAL }}
            whileHover={{ 
              y: -2,
              boxShadow: `0 20px 40px ${TEAL}40`,
            }}
            whileTap={{ scale: 0.95 }}
          >
            {/* Animated gradient overlay */}
            <motion.div
              className="absolute inset-0"
              style={{
                background: `linear-gradient(135deg, ${TEAL_LIGHT} 0%, ${TEAL_DARK} 100%)`,
                opacity: 0,
              }}
              whileHover={{ opacity: 1 }}
              transition={{ duration: 0.3 }}
            />

            {/* Shimmer effect */}
            <motion.div
              className="absolute inset-0"
              style={{
                background: `linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.3) 50%, transparent 100%)`,
              }}
              initial={{ x: "-100%" }}
              animate={{ x: "200%" }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "linear",
                repeatDelay: 1,
              }}
            />

            <span className="relative z-10 flex items-center gap-2">
              Get a Quote
              <motion.span
                className="opacity-0 group-hover:opacity-100"
                initial={{ x: -5 }}
                whileHover={{ x: 0 }}
              >
                →
              </motion.span>
            </span>

            {/* Glow effect */}
            <motion.div
              className="absolute inset-0 rounded-2xl"
              style={{
                boxShadow: `0 0 0px ${TEAL}`,
              }}
              whileHover={{
                boxShadow: `0 0 30px ${TEAL}`,
              }}
              transition={{ duration: 0.3 }}
            />
          </motion.a>

          {/* Language Toggle with animation */}
          <motion.button
            onClick={onToggleLanguage}
            className="px-5 py-3 rounded-2xl text-sm font-bold border-2 relative overflow-hidden group"
            style={{
              borderColor: `${TEAL}30`,
              color: "#111",
              background: "white",
            }}
            whileHover={{
              y: -2,
              borderColor: TEAL,
              color: TEAL,
              boxShadow: `0 10px 30px ${TEAL}20`,
            }}
            whileTap={{ scale: 0.95 }}
            aria-label="Toggle language"
          >
            {/* Hover background */}
            <motion.div
              className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100"
              style={{ background: `${TEAL}08` }}
              transition={{ duration: 0.2 }}
            />

            <span className="relative z-10">
              {languageIsArabic ? "EN" : "العربية"}
            </span>
          </motion.button>
        </div>
      </div>

      {/* Bottom shadow */}
      <div
        className="absolute bottom-0 left-0 right-0 h-px"
        style={{
          background: `linear-gradient(90deg, transparent 0%, ${TEAL}30 50%, transparent 100%)`,
        }}
      />
    </div>
  );
}