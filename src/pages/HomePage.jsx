// HomePage.jsx
import { useEffect } from "react";
import { useLocation } from "react-router-dom";

import HeroSection from "../components/Hersection";
import TopCategories from "../components/TopCategories";
import AboutWelcomeSection from "../components/AboutWelcomeSection";
import StoneProductsHoverGrid from "../components/StoneProductsHoverGrid";
import InspirationSection from "../components/InspirationSection";
import BlogSection from "../components/BlogSection";
import TrendingCategoriesAnimated from "../components/TopCategories";


// import ContactPage from "./ContactPage";
// import ServicesSection from "../components/ServiceSection";
// import WhyChooseUs from "../components/WhyChooseUs";
// import TestimonialsSection from "../components/TestimonialsSection";
// import ServiceHighlights from "../components/ServiceHighlights";
// import FaqSection from "../components/FaqSection";
// import ComfortCtaSection from "../components/ComfortCtaSection";
// import WorkProcessSection from "../components/WorkProcessSection";

export default function HomePage() {
  const location = useLocation();

  useEffect(() => {
    const target = location.state?.scrollTo;
    if (target) {
      // wait for sections to render
      requestAnimationFrame(() => {
        document.getElementById(target)?.scrollIntoView({ behavior: "smooth" });
      });
    }
  }, [location.state]);

  return (
    <>
      {/* <section id="home"></section> */}
      <HeroSection />
      <TopCategories/>
     
      <AboutWelcomeSection/>
      <StoneProductsHoverGrid/>
   <InspirationSection/>
      <BlogSection />
      
      
      
    </>
  );
}
