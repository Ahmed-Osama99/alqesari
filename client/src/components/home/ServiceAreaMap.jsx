import { useTranslation } from "react-i18next";
import { faLocationDot } from "@fortawesome/free-solid-svg-icons";
import { faWhatsapp as faWhatsappBrand } from "@fortawesome/free-brands-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

const areas = [
  "مدينة نصر",
  "التجمع",
  "مصر الجديدة",
  "المعادي",
  "6 أكتوبر",
  "الشيخ زايد",
  "الشروق",
  "مدينتي",
];

const ServiceAreaMap = () => {
  const { t } = useTranslation();

  return (
    <section id="support" className="py-16 bg-gray-50 dark:bg-dark-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-center mb-8">
          {t("serviceArea.title")}
        </h2>
        <div className="bg-gradient-to-br from-blue-100 to-blue-200 dark:from-blue-900/30 dark:to-blue-800/30 rounded-2xl p-8 mb-8">
          <div className="flex flex-col items-center justify-center py-16">
            <FontAwesomeIcon
              icon={faLocationDot}
              className="w-16 h-16 text-blue-600 mb-4"
            />
            <p className="text-blue-800 dark:text-blue-200 font-medium">
              نغطي معظم مناطق القاهرة الكبرى
            </p>
          </div>
        </div>
        <div className="flex flex-wrap gap-3 justify-center mb-8">
          {areas.map((area) => (
            <span
              key={area}
              className="px-4 py-2 bg-white dark:bg-dark-card rounded-full text-sm shadow-sm"
            >
              {area}
            </span>
          ))}
        </div>
        <div className="text-center">
          <a
            href={`https://wa.me/?text=${encodeURIComponent(t("serviceArea.checkMessage"))}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
          >
            <FontAwesomeIcon icon={faWhatsappBrand} className="w-5 h-5" />
            {t("serviceArea.checkAvailability")}
          </a>
        </div>
      </div>
    </section>
  );
};

export default ServiceAreaMap;
