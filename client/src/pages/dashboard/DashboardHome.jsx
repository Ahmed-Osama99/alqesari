import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { faSnowflake, faTag, faBox } from "@fortawesome/free-solid-svg-icons";
import { faWhatsapp } from "@fortawesome/free-brands-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { productService } from "../../services/productService";
import { brandService } from "../../services/brandService";
import { settingsService } from "../../services/settingsService";

const DashboardHome = () => {
  const { t } = useTranslation();
  const [stats, setStats] = useState({
    products: 0,
    brands: 0,
    whatsapp: 0,
    outOfStock: 0,
  });

  useEffect(() => {
    const fetch = async () => {
      try {
        const [productsRes, brandsRes, whatsappRes] = await Promise.all([
          productService.getAll({ limit: 100 }),
          brandService.getAll(),
          settingsService.getWhatsAppNumbers(),
        ]);
        const products = productsRes.data.data.products;
        setStats({
          products: productsRes.data.data.totalProducts,
          brands: brandsRes.data.data.filter((b) => b.isActive).length,
          whatsapp: whatsappRes.data.data.filter((n) => n.isActive).length,
          outOfStock: products.filter((p) => !p.inStock).length,
        });
      } catch (err) {
        console.error(err);
      }
    };
    fetch();
  }, []);

  const cards = [
    {
      label: t("dashboard.totalProducts"),
      value: stats.products,
      icon: faSnowflake,
      color: "text-blue-600",
    },
    {
      label: t("dashboard.activeBrands"),
      value: stats.brands,
      icon: faTag,
      color: "text-green-600",
    },
    {
      label: t("dashboard.whatsappNumbers"),
      value: stats.whatsapp,
      icon: faWhatsapp,
      color: "text-green-500",
    },
    {
      label: t("dashboard.outOfStock"),
      value: stats.outOfStock,
      icon: faBox,
      color: "text-red-600",
    },
  ];

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6">{t("dashboard.overview")}</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {cards.map((card) => (
          <div
            key={card.label}
            className="bg-white dark:bg-dark-card rounded-xl p-6 shadow-sm"
          >
            <div className={`text-4xl mb-4 ${card.color}`}>
              <FontAwesomeIcon icon={card.icon} />
            </div>
            <div className="text-3xl font-bold">{card.value}</div>
            <div className="text-gray-500 dark:text-dark-muted mt-1">
              {card.label}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DashboardHome;
