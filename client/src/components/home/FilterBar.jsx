import { useState } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import { faSearch } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useBrands } from "../../hooks/useBrands";
import { useLanguage } from "../../context/LanguageContext";

const FilterBar = () => {
  const { t } = useTranslation();
  const { lang } = useLanguage();
  const navigate = useNavigate();
  const { brands } = useBrands();
  const [filters, setFilters] = useState({
    brand: "",
    horsepower: "",
    type: "",
    minPrice: "",
    maxPrice: "",
  });

  const horsepowerOptions = [
    { value: "1", label: t("filter.hp1") },
    { value: "1.5", label: t("filter.hp15") },
    { value: "2", label: t("filter.hp2") },
    { value: "2.25", label: t("filter.hp225") },
    { value: "3", label: t("filter.hp3") },
  ];

  const typeOptions = [
    { value: "", label: t("filter.all") },
    { value: "split", label: t("filter.split") },
    { value: "window", label: t("filter.window") },
    { value: "cassette", label: t("filter.cassette") },
  ];

  const handleSearch = () => {
    const params = new URLSearchParams();
    if (filters.brand) params.append("brand", filters.brand);
    if (filters.horsepower) params.append("horsepower", filters.horsepower);
    if (filters.type) params.append("type", filters.type);
    navigate(`/shop?${params.toString()}`);
  };

  return (
    <section className="py-8 bg-gradient-to-r from-primary-600 to-primary-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl font-bold text-white mb-6 text-center">
          {t("filter.title")}
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="flex gap-2 items-center">
            <label
              htmlFor="brand-filter"
              className="text-white text-sm font-semibold"
            >
              {t("dashboard.brand")}
            </label>
            <select
              id="brand-filter"
              value={filters.brand}
              onChange={(e) =>
                setFilters({ ...filters, brand: e.target.value })
              }
              className="px-4 flex-1 py-3 rounded-lg bg-white text-gray-900 focus:ring-2 focus:ring-white outline-none"
            >
              <option value="">{t("filter.all")}</option>
              {brands.map((brand) => (
                <option key={brand._id} value={brand._id}>
                  {lang === "ar" ? brand.nameAr : brand.name}
                </option>
              ))}
            </select>
          </div>

          <div className="flex gap-2 items-center">
            <label
              htmlFor="horse-power-filter"
              className="text-white text-sm font-semibold"
            >
              {t("filter.horsepower")}
            </label>
            <select
              id="horse-power-filter"
              value={filters.horsepower}
              onChange={(e) =>
                setFilters({ ...filters, horsepower: e.target.value })
              }
              className="px-4 flex-1 py-3 rounded-lg bg-white text-gray-900 focus:ring-2 focus:ring-white outline-none"
            >
              <option value="">{t("filter.horsepower")}</option>
              {horsepowerOptions.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>

          <div className="flex gap-2 items-center">
            <label
              htmlFor="ac-type-filter"
              className="text-white text-sm font-semibold"
            >
              {t("filter.acType")}
            </label>
            <select
              id="ac-type-filter"
              value={filters.type}
              onChange={(e) => setFilters({ ...filters, type: e.target.value })}
              className="px-4 flex-1 py-3 rounded-lg bg-white text-gray-900 focus:ring-2 focus:ring-white outline-none"
            >
              {typeOptions.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>
          <button
            onClick={handleSearch}
            className="px-6 py-3 bg-dark-bg hover:bg-dark-card text-white font-semibold rounded-lg transition-colors flex items-center justify-center gap-2"
          >
            <FontAwesomeIcon icon={faSearch} className="w-5 h-5" />
            {t("filter.searchButton")}
          </button>
        </div>
      </div>
    </section>
  );
};

export default FilterBar;
