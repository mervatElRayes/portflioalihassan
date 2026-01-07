import i18next from "i18next";
import { useTranslation, initReactI18next } from "react-i18next";
import LanguageDetector from "i18next-browser-languagedetector";
import HttpApi from "i18next-http-backend";
import "flag-icon-css/css/flag-icons.min.css";
import { useEffect, useState } from "react";
import cookies from "js-cookie";
const languages = [
  {
    code: "fr",
    countryLangug: "FR",
    country_code: "fr",
  },
  {
    code: "ar",
    countryLangug: "ع",
    country_code: "eg",
    dir: "rtl",
  },

  {
    code: "en",
    countryLangug: "EN",
    country_code: "gb",
  },
];
i18next
  .use(initReactI18next)
  .use(LanguageDetector)
  .use(HttpApi)
  .init({
    supportedLngs: ["en", "ar", "fr"],
    fallbackLng: "en",
    detection: {
      order: ["cookie", "htmlTag", "localStorage", "path", "subdomain"],
      caches: ["cookie"],
    },
    backend: {
      loadPath: "/assets/locales/{{lng}}/translation.json",
    },
  });

function Languages() {
  const currentLanguageCode = cookies.get("i18next") || "en";
  const currentLanguageCode2 = cookies.get("i18next") || "fr";
  const currentLanguage = languages.find(
    (lang) => lang.code === currentLanguageCode && currentLanguageCode2
  );
  const { t } = useTranslation();
  useEffect(() => {
    document.body.dir = currentLanguage.dir || "ltr";
  }, [currentLanguage]);
  return (
    <div className="langBtn">
      <div className="d-flex flex-column align-items-start">
        <div className="dropdown">
          <button
            className="dropdown-toggle flex"
            type="button"
            id="dropdownMenuButton1"
            data-bs-toggle="dropdown"
            aria-expanded="false"
          >
            <div className="icon-globe1"></div>
          </button>
          <ul
            className="dropdown-menu"
            id="dropdown-menu"
            aria-labelledby="dropdownMenuButton1"
          >
            {languages.map(({ code, countryLangug, country_code }) => (
              <li key={country_code} className="flex lanLi">
                <span
                  className={`flag-icon flag-icon-${country_code} mx-1`}
                ></span>
                <button
                  className="dropdown-item"
                  id="dropdown-itemlang"
                  onClick={() => i18next.changeLanguage(code)}
                >
                  {countryLangug}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

export default Languages;
