import React from "react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";

const BRAND = "#088F8F";

export default function FooterSimple() {
  const { t, i18n } = useTranslation();
  const dir = i18n.dir();
  const isRTL = dir === "rtl";

  const salesPhones = t("footerSimple.salesPhones", { returnObjects: true });
  const addressLines = t("footerSimple.addressLines", { returnObjects: true });

  const safeSalesPhones = Array.isArray(salesPhones) ? salesPhones : [];
  const safeAddressLines = Array.isArray(addressLines) ? addressLines : [];

  const managementPhone = t("footerSimple.managementPhone");
  const emailValue = t("footerSimple.emailValue");
  const emailText = t("footerSimple.email");

  const toTel = (num = "") => `tel:${String(num).replace(/\s+/g, "")}`;

  return (
    <footer dir={dir} className="bg-white border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top */}
        <div className="py-10 sm:py-12">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-8">
            {/* Brand */}
            <div className={`md:col-span-4 ${isRTL ? "text-right" : "text-left"}`}>
              <p className="text-lg sm:text-xl font-black text-gray-900">
                {t("footerSimple.company")}
              </p>
              <p className="text-sm sm:text-base text-gray-500 mt-1 max-w-md">
                {t("footerSimple.tagline")}
              </p>

              <div
                className="mt-4 h-[3px] w-14 rounded-full"
                style={{
                  background: `linear-gradient(90deg, ${BRAND}, rgba(8,143,143,0.15))`,
                  marginLeft: isRTL ? "auto" : 0,
                }}
              />
            </div>

            {/* Links */}
            <div className="md:col-span-4">
              <p className={`text-sm font-bold text-gray-900 mb-3 ${isRTL ? "text-right" : "text-left"}`}>
                {t("footerSimple.linksTitle", { defaultValue: "Quick Links" })}
              </p>

              {/* Responsive:
                  - Mobile: 2 columns
                  - Desktop: 1 column (looks more premium + avoids awkward spacing)
              */}
              <nav
                className={[
                  "grid gap-x-6 gap-y-3",
                  "grid-cols-2",
                  "sm:grid-cols-2",
                  "md:grid-cols-1",
                  isRTL ? "text-right" : "text-left",
                ].join(" ")}
              >
                <Link
                  className="text-sm font-semibold text-gray-700 hover:text-gray-900 hover:underline underline-offset-4"
                  to="/about"
                >
                  {t("footerSimple.links.about")}
                </Link>
                {/* <Link
                  className="text-sm font-semibold text-gray-700 hover:text-gray-900 hover:underline underline-offset-4"
                  to="/products"
                >
                  {t("footerSimple.links.products")}
                </Link> */}
                <Link
                  className="text-sm font-semibold text-gray-700 hover:text-gray-900 hover:underline underline-offset-4"
                  to="/inspiration"
                >
                  {t("footerSimple.links.inspiration")}
                </Link>
                <Link
                  className="text-sm font-semibold text-gray-700 hover:text-gray-900 hover:underline underline-offset-4"
                  to="/contact"
                >
                  {t("footerSimple.links.contact")}
                </Link>
              </nav>
            </div>

            {/* Contact */}
            <div className={`md:col-span-4 ${isRTL ? "text-right" : "text-left"}`}>
              <p className="text-sm font-bold text-gray-900 mb-3">
                {t("footerSimple.contactTitle")}
              </p>

              {/* Make contact blocks breathe more on mobile */}
              <div className="space-y-4 text-sm text-gray-600">
                {/* Management */}
                <div className="leading-relaxed">
                  <p className="font-semibold text-gray-900">
                    {t("footerSimple.managementLabel", { defaultValue: "Management" })}
                  </p>
                  <a
                    href={toTel(managementPhone)}
                    className="break-words hover:underline underline-offset-4"
                    style={{ color: BRAND }}
                  >
                    {managementPhone}
                  </a>
                </div>

                {/* Sales */}
                <div className="leading-relaxed">
                  <p className="font-semibold text-gray-900">
                    {t("footerSimple.salesLabel", { defaultValue: "Sales" })}
                  </p>
                  <div className="space-y-1">
                    {safeSalesPhones.map((ph, idx) => (
                      <a
                        key={`${ph}-${idx}`}
                        href={toTel(ph)}
                        className="block break-words hover:underline underline-offset-4"
                        style={{ color: BRAND }}
                      >
                        {ph}
                      </a>
                    ))}
                  </div>
                </div>

                {/* Address */}
                <div className="leading-relaxed">
                  <p className="font-semibold text-gray-900">
                    {t("footerSimple.addressLabel", { defaultValue: "Address" })}
                  </p>
                  <div className="space-y-1">
                    {safeAddressLines.map((line, idx) => (
                      <p key={`${line}-${idx}`} className="break-words">
                        {line}
                      </p>
                    ))}
                  </div>
                </div>

                {/* Email */}
                <div className="leading-relaxed">
                  <p className="font-semibold text-gray-900">
                    {t("footerSimple.emailLabel", { defaultValue: "Email" })}
                  </p>
                  <a
                    href={`mailto:${emailValue}`}
                    className="break-words hover:underline underline-offset-4"
                    style={{ color: BRAND }}
                  >
                    {emailText}
                  </a>
                </div>
              </div>

              {/* Optional CTA button (mobile-friendly) */}
              {/* 
              <a
                href={`mailto:${emailValue}`}
                className="mt-5 inline-flex w-full sm:w-auto items-center justify-center rounded-xl px-4 py-2 text-sm font-black text-white"
                style={{ backgroundColor: BRAND }}
              >
                {t("footerSimple.cta")}
                <span className={`ms-2 ${isRTL ? "rotate-180" : ""}`}>→</span>
              </a>
              */}
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-gray-200 py-5 sm:py-6">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-gray-500 text-center sm:text-left">
              {t("footerSimple.copyright")}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
