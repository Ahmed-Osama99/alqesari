import { useState, useEffect, useMemo } from "react";
import { useTranslation } from "react-i18next";
import { useSearchParams } from "react-router-dom";
import { faFilter, faTh, faList } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { productService } from "../services/productService";
import { brandService } from "../services/brandService";
import ProductCard from "../components/ui/ProductCard";
import LoadingSpinner from "../components/ui/LoadingSpinner";
import { useLanguage } from "../context/LanguageContext";
import { useDebounce } from "../hooks/useDebounce";

const Shop = () => {
  const { t } = useTranslation();
  const { lang } = useLanguage();
  const [searchParams, setSearchParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [brands, setBrands] = useState([]);
  const [loading, setLoading] = useState(true);
  const [pagination, setPagination] = useState({
    totalProducts: 0,
    totalPages: 1,
    currentPage: 1,
  });
  const [filtersOpen, setFiltersOpen] = useState(false);

  const [filters, setFilters] = useState({
    brand: searchParams.get("brand") || "",
    horsepower: searchParams.get("horsepower") || "",
    minPrice: searchParams.get("minPrice") || "",
    maxPrice: searchParams.get("maxPrice") || "",
    type: "",
    inStock: false,
    search: searchParams.get("search") || "",
    sort: "newest",
  });

  const debouncedSearch = useDebounce(filters.search, 300);

  useEffect(() => {
    brandService
      .getAll()
      .then((res) => setBrands(res.data.data))
      .catch(console.error);
  }, []);

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      try {
        const params = {
          page: pagination.currentPage,
          limit: 12,
          sort: filters.sort,
        };
        if (filters.brand) params.brand = filters.brand;
        if (filters.horsepower) params.horsepower = filters.horsepower;
        if (filters.minPrice) params.minPrice = filters.minPrice;
        if (filters.maxPrice) params.maxPrice = filters.maxPrice;
        if (filters.type) params.type = filters.type;
        if (filters.inStock) params.inStock = "true";
        if (debouncedSearch) params.search = debouncedSearch;

        const res = await productService.getAll(params);
        setProducts(res.data.data.products);
        setPagination(res.data.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, [
    pagination.currentPage,
    filters.sort,
    filters.brand,
    filters.horsepower,
    filters.minPrice,
    filters.maxPrice,
    filters.type,
    filters.inStock,
    debouncedSearch,
  ]);

  const clearFilters = () => {
    setFilters({
      brand: "",
      horsepower: "",
      minPrice: "",
      maxPrice: "",
      type: "",
      inStock: false,
      search: "",
      sort: "newest",
    });
    setSearchParams({});
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-dark-bg py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold">{t("shop.title")}</h1>
          <button
            onClick={() => setFiltersOpen(!filtersOpen)}
            className="lg:hidden px-4 py-2 bg-primary-600 text-white rounded-lg flex items-center gap-2"
          >
            <FontAwesomeIcon icon={faFilter} />
            {t("shop.filters")}
          </button>
        </div>

        <div className="flex gap-6">
          {/* Overlay for small screens */}
          {filtersOpen && (
            <button
              type="button"
              aria-label="Close filters"
              onClick={() => setFiltersOpen(false)}
              className="lg:hidden fixed inset-0 z-40 bg-black/50"
            />
          )}

          <aside
            className={`w-64 flex-shrink-0 ${
              filtersOpen ? "block" : "hidden"
            } lg:block ${filtersOpen ? "fixed z-50 start-0 top-0 bottom-0" : ""}`}
          >
            <div className="bg-white dark:bg-dark-card rounded-xl p-6 shadow-sm sticky top-20">
              {/* Close button for small screens */}
              <div className="lg:hidden flex justify-end mb-4">
                <button
                  type="button"
                  aria-label="Close filters"
                  onClick={() => setFiltersOpen(false)}
                  className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-dark-bg"
                >
                  <span aria-hidden="true" className="text-xl leading-none">
                    ✕
                  </span>
                </button>
              </div>

              <div className="mb-6">
                <label className="block text-sm font-medium mb-2">
                  {t("common.search")}
                </label>
                <input
                  type="search"
                  value={filters.search}
                  onChange={(e) =>
                    setFilters({ ...filters, search: e.target.value })
                  }
                  placeholder={t("common.search")}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-dark-border rounded-lg bg-white dark:bg-dark-bg"
                />
              </div>

              <div className="mb-6">
                <label className="block text-sm font-medium mb-2">
                  {t("dashboard.brand")}
                </label>
                <select
                  value={filters.brand}
                  onChange={(e) =>
                    setFilters({ ...filters, brand: e.target.value })
                  }
                  className="w-full px-3 py-2 border border-gray-300 dark:border-dark-border rounded-lg bg-white dark:bg-dark-bg"
                >
                  <option value="">{t("filter.all")}</option>
                  {brands.map((brand) => (
                    <option key={brand._id} value={brand._id}>
                      {lang === "ar" ? brand.nameAr : brand.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="mb-6">
                <label className="block text-sm font-medium mb-2">
                  {t("dashboard.horsepower")}
                </label>
                <select
                  value={filters.horsepower}
                  onChange={(e) =>
                    setFilters({ ...filters, horsepower: e.target.value })
                  }
                  className="w-full px-3 py-2 border border-gray-300 dark:border-dark-border rounded-lg bg-white dark:bg-dark-bg"
                >
                  <option value="">{t("filter.all")}</option>
                  {[1, 1.5, 2, 2.25, 3].map((hp) => (
                    <option key={hp} value={hp}>
                      {hp} {lang === "ar" ? "حصان" : "HP"}
                    </option>
                  ))}
                </select>
              </div>

              <div className="mb-6">
                <label className="block text-sm font-medium mb-2">
                  {t("filter.acType")}
                </label>
                <select
                  value={filters.type}
                  onChange={(e) =>
                    setFilters({ ...filters, type: e.target.value })
                  }
                  className="w-full px-3 py-2 border border-gray-300 dark:border-dark-border rounded-lg bg-white dark:bg-dark-bg"
                >
                  <option value="">{t("filter.all")}</option>
                  <option value="split">{t("filter.split")}</option>
                  <option value="window">{t("filter.window")}</option>
                  <option value="cassette">{t("filter.cassette")}</option>
                </select>
              </div>

              <div className="mb-6">
                <label className="block text-sm font-medium mb-2">
                  {t("dashboard.price")} (EGP)
                </label>
                <div className="flex gap-2">
                  <input
                    type="number"
                    placeholder={lang === "ar" ? "من" : "From"}
                    value={filters.minPrice}
                    onChange={(e) =>
                      setFilters({ ...filters, minPrice: e.target.value })
                    }
                    className="w-1/2 px-3 py-2 border border-gray-300 dark:border-dark-border rounded-lg bg-white dark:bg-dark-bg"
                  />
                  <input
                    type="number"
                    placeholder={lang === "ar" ? "الى" : "To"}
                    value={filters.maxPrice}
                    onChange={(e) =>
                      setFilters({ ...filters, maxPrice: e.target.value })
                    }
                    className="w-1/2 px-3 py-2 border border-gray-300 dark:border-dark-border rounded-lg bg-white dark:bg-dark-bg"
                  />
                </div>
              </div>

              <div className="mb-6">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={filters.inStock}
                    onChange={(e) =>
                      setFilters({ ...filters, inStock: e.target.checked })
                    }
                    className="w-4 h-4 rounded border-gray-300"
                  />
                  <span className="text-sm">{t("shop.inStock")}</span>
                </label>
              </div>

              <button
                onClick={clearFilters}
                className="w-full py-2 text-primary-600 hover:bg-primary-50 rounded-lg transition-colors"
              >
                {lang === "ar" ? "إعادة ضبط" : "Reset"}
              </button>
            </div>
          </aside>

          <div className="flex-1">
            <div className="flex justify-between items-center mb-6">
              <p className="text-gray-600 dark:text-dark-muted">
                {pagination.totalProducts} {lang === "ar" ? "منتج" : "products"}
              </p>
              <select
                value={filters.sort}
                onChange={(e) =>
                  setFilters({ ...filters, sort: e.target.value })
                }
                className="px-4 py-2 border border-gray-300 dark:border-dark-border rounded-lg bg-white dark:bg-dark-card"
              >
                <option value="newest">{t("shop.sortNewest")}</option>
                <option value="price_asc">{t("shop.sortPriceLow")}</option>
                <option value="price_desc">{t("shop.sortPriceHigh")}</option>
                <option value="popular">{t("shop.sortPopular")}</option>
              </select>
            </div>

            {loading ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {[...Array(6)].map((_, i) => (
                  <div
                    key={i}
                    className="bg-white dark:bg-dark-card rounded-xl h-80 animate-pulse"
                  ></div>
                ))}
              </div>
            ) : products.length === 0 ? (
              <div className="text-center py-16">
                <FontAwesomeIcon
                  icon={faTh}
                  className="w-16 h-16 text-gray-300 dark:text-dark-border mb-4"
                />
                <p className="text-xl text-gray-500">{t("shop.noProducts")}</p>
              </div>
            ) : (
              <>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {products.map((product) => (
                    <ProductCard key={product._id} product={product} />
                  ))}
                </div>

                {pagination.totalPages > 1 && (
                  <div className="flex justify-center gap-2 mt-8">
                    <button
                      onClick={() =>
                        setPagination({
                          ...pagination,
                          currentPage: pagination.currentPage - 1,
                        })
                      }
                      disabled={pagination.currentPage === 1}
                      className="px-4 py-2 border border-gray-300 dark:border-dark-border rounded-lg disabled:opacity-50"
                    >
                      {lang === "ar" ? "??????" : "Previous"}
                    </button>
                    {[...Array(pagination.totalPages)].map((_, i) => (
                      <button
                        key={i}
                        onClick={() =>
                          setPagination({ ...pagination, currentPage: i + 1 })
                        }
                        className={`px-4 py-2 rounded-lg ${pagination.currentPage === i + 1 ? "bg-primary-600 text-white" : "border border-gray-300 dark:border-dark-border"}`}
                      >
                        {i + 1}
                      </button>
                    ))}
                    <button
                      onClick={() =>
                        setPagination({
                          ...pagination,
                          currentPage: pagination.currentPage + 1,
                        })
                      }
                      disabled={
                        pagination.currentPage === pagination.totalPages
                      }
                      className="px-4 py-2 border border-gray-300 dark:border-dark-border rounded-lg disabled:opacity-50"
                    >
                      {lang === "ar" ? "??????" : "Next"}
                    </button>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Shop;
