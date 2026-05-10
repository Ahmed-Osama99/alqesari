import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import {
  faBolt,
  faCertificate,
  faClock,
  faShield,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useLanguage } from "../../context/LanguageContext";

const HeroSection = () => {
  const { t } = useTranslation();
  const { lang } = useLanguage();

  return (
    <section className="relative bg-gradient-to-br from-primary-600 to-primary-800 py-16 md:py-24 overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-72 h-72 bg-white rounded-full blur-3xl"></div>
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-primary-400 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div
          className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${lang === "ar" ? "" : ""}`}
        >
          <div className={lang === "ar" ? "lg:pr-12" : "lg:pl-12"}>
            <h1 className="text-3xl md:text-5xl font-bold text-white mb-6 leading-tight">
              {t("hero.headline")}
            </h1>
            <p className="text-lg text-primary-100 mb-8">{t("hero.sub")}</p>
            <div className="flex flex-wrap gap-4">
              <Link
                to="/shop"
                className="px-8 py-3 bg-white text-primary-700 font-semibold rounded-lg hover:bg-gray-100 transition-colors shadow-lg"
              >
                {t("hero.browseButton")}
              </Link>
              <a
                href="https://wa.me/"
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-3 border-2 border-white text-white font-semibold rounded-lg hover:bg-white/10 transition-colors"
              >
                {t("hero.quoteButton")}
              </a>
            </div>
          </div>

          <div className="relative">
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 aspect-square flex items-center justify-center">
              <FontAwesomeIcon
                icon={faBolt}
                className="w-32 h-32 text-white/80"
              />
            </div>
            <div className="absolute -top-4 -right-4 bg-white rounded-xl shadow-xl p-4 flex items-center gap-3">
              <FontAwesomeIcon
                icon={faCertificate}
                className="w-8 h-8 text-green-500"
              />
              <div>
                <div className="font-semibold text-sm text-gray-900">
                  {t("hero.badge1")}
                </div>
              </div>
            </div>
            <div className="absolute -bottom-4 -left-4 bg-white rounded-xl shadow-xl p-4 flex items-center gap-3">
              <FontAwesomeIcon
                icon={faClock}
                className="w-8 h-8 text-primary-500"
              />
              <div>
                <div className="font-semibold text-sm text-gray-900">
                  {t("hero.badge2")}
                </div>
              </div>
            </div>
            <div className="absolute top-1/2 -right-8 bg-white rounded-xl shadow-xl p-4 flex items-center gap-3">
              <FontAwesomeIcon
                icon={faShield}
                className="w-8 h-8 text-yellow-500"
              />
              <div>
                <div className="font-semibold text-sm text-gray-900">
                  {t("hero.badge3")}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
