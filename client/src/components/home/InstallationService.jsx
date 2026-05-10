import { useTranslation } from "react-i18next";
import { faCircleCheck, faTools } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useLanguage } from "../../context/LanguageContext";

const InstallationService = () => {
  const { t } = useTranslation();
  const { lang } = useLanguage();

  const features = [
    t("installation.feature1"),
    t("installation.feature2"),
    t("installation.feature3"),
    t("installation.feature4"),
  ];

  return (
    <section id="installation" className="py-16 bg-gray-50 dark:bg-dark-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${lang === "ar" ? "" : "lg:flex-row-reverse"}`}>
          <div>
            <h2 className="text-3xl font-bold mb-4">{t("installation.title")}</h2>
            <p className="text-gray-600 dark:text-dark-muted mb-6">{t("installation.subtitle")}</p>
            <ul className="space-y-4">
              {features.map((feature, idx) => (
                <li key={idx} className="flex items-center gap-3">
                  <FontAwesomeIcon icon={faCircleCheck} className="w-6 h-6 text-green-500 flex-shrink-0" />
                  <span className="text-lg">{feature}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="bg-gradient-to-br from-primary-100 to-primary-200 dark:from-primary-900/30 dark:to-primary-800/30 rounded-2xl p-12 flex items-center justify-center">
            <FontAwesomeIcon icon={faTools} className="w-32 h-32 text-primary-600 dark:text-primary-400" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default InstallationService;
