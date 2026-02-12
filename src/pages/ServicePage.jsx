import React from "react";
import ServiceFeatureSections from "../components/services/ServiceFeatureSections";
import ServicesStickyNav from "../components/services/ServicesStickyNav";
import SimpleBlogSection from "../components/BlogSection";
import ServicesIntroWhite from "../components/services/ServicesIntro";

export default function ServicePage() {
  return (
    <main className="w-full bg-white">
      {/* Intro */}
      <ServicesIntroWhite/>

      {/* Premium layout with Sticky Nav + Sections */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <ServicesStickyNav />
          <div className="lg:col-span-9">
            <ServiceFeatureSections />
          </div>
        </div>
      </section>

      {/* Blog preview */}
      <SimpleBlogSection />
    </main>
  );
}
