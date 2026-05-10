import { useTranslation } from "react-i18next";
import { faWhatsapp } from "@fortawesome/free-brands-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

const CTABanner = () => {
  const { t } = useTranslation();

  return (
    <section className="py-16 bg-gradient-to-r from-primary-600 to-primary-700">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">{t("cta.title")}</h2>
        <p className="text-primary-100 mb-8 text-lg">{t("cta.subtitle")}</p>
        <a
          href="https://wa.me/"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-8 py-4 border-2 border-white text-white rounded-lg hover:bg-white hover:text-primary-700 transition-colors font-semibold"
        >
          <FontAwesomeIcon icon={faWhatsapp} className="w-6 h-6" />
          {t("cta.button")}
        </a>
      </div>
    </section>
  );
};

export default CTABanner;
