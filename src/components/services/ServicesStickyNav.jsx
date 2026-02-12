import React, { useMemo } from "react";
import { useTranslation } from "react-i18next";

const BRAND = "#088F8F";

export default function ServicesStickyNav() {
  const { t, i18n } = useTranslation();
  const dir = i18n.dir();
  const isRTL = dir === "rtl";

  const sections = useMemo(() => {
    const raw = t("servicesPage.sections", { returnObjects: true });
    return Array.isArray(raw) ? raw : [];
  }, [t]);

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  if (!sections.length) return null;

  return (
    <aside dir={dir} className="hidden lg:block lg:col-span-3">
      <div className="sticky top-24 rounded-2xl border border-gray-100 bg-white shadow-sm p-4">
        <p className={`text-xs font-black tracking-widest text-gray-500 uppercase ${isRTL ? "text-right" : "text-left"}`}>
          {t("servicesPage.navTitle", { defaultValue: "Services" })}
        </p>

        <div className="mt-3 flex flex-col gap-2">
          {sections.map((s) => (
            <button
              key={s.id}
              onClick={() => scrollTo(s.id)}
              className={`w-full rounded-xl px-3 py-2 text-sm font-semibold transition hover:bg-gray-50 ${
                isRTL ? "text-right" : "text-left"
              }`}
              style={{ border: `1px solid ${BRAND}20` }}
            >
              <span className="inline-flex items-center gap-2">
                <span className="h-2 w-2 rounded-full" style={{ background: BRAND }} />
                {s.title}
              </span>
            </button>
          ))}
        </div>

        {/* <button
          onClick={() => scrollTo("services")}
          className="mt-4 w-full rounded-xl px-3 py-2 text-sm font-bold text-white"
          style={{ background: BRAND }}
        >
          {t("servicesPage.navAll", { defaultValue: "View all sections" })}
        </button> */}
      </div>
    </aside>
  );
}
