import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import {
  faChevronLeft,
  faChevronRight,
} from "@fortawesome/free-solid-svg-icons";
import { faWhatsapp } from "@fortawesome/free-brands-svg-icons";
import {
  faTachometerAlt,
  faBolt,
  faGlobe,
  faShieldAlt,
  faStar,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { productService } from "../services/productService";
import { formatPrice } from "../utils/formatPrice";
import { handleWhatsAppBuy } from "../utils/whatsapp";
import ProductCard from "../components/ui/ProductCard";
import LoadingSpinner from "../components/ui/LoadingSpinner";
import { useLanguage } from "../context/LanguageContext";

const ProductDetail = () => {
  const { slug } = useParams();
  const { t } = useTranslation();
  const { lang } = useLanguage();
  const [product, setProduct] = useState(null);
  const [related, setRelated] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedImage, setSelectedImage] = useState(0);

  useEffect(() => {
    const fetch = async () => {
      setLoading(true);
      try {
        const res = await productService.getBySlug(slug);
        setProduct(res.data.data);
        setSelectedImage(0);

        const relatedRes = await productService.getAll({
          brand: res.data.data.brand._id,
          horsepower: res.data.data.horsepower,
          limit: 4,
        });
        setRelated(
          relatedRes.data.data.products.filter(
            (p) => p._id !== res.data.data._id,
          ),
        );
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetch();
  }, [slug]);

  if (loading) return <LoadingSpinner />;
  if (!product)
    return <div className="text-center py-16">{t("common.error")}</div>;

  const name = lang === "ar" ? product.nameAr : product.nameEn;
  const description =
    lang === "ar" ? product.descriptionAr : product.descriptionEn;
  const brandName = lang === "ar" ? product.brand?.nameAr : product.brand?.name;
  const specs = product.specifications || {};

  const prevImage = () =>
    setSelectedImage((prev) =>
      prev === 0 ? product.images.length - 1 : prev - 1,
    );
  const nextImage = () =>
    setSelectedImage((prev) =>
      prev === product.images.length - 1 ? 0 : prev + 1,
    );

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-dark-bg py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white dark:bg-dark-card rounded-xl shadow-sm p-6 mb-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="relative">
              <div className="aspect-square rounded-xl overflow-hidden bg-gray-100 dark:bg-dark-bg">
                <img
                  src={product.images[selectedImage] || product.mainImage}
                  alt={name}
                  className="w-full h-full object-cover"
                />
              </div>
              {product.images.length > 1 && (
                <>
                  <button
                    onClick={prevImage}
                    className="absolute top-1/2 left-4 -translate-y-1/2 p-2 bg-white dark:bg-dark-card rounded-full shadow-lg hover:bg-gray-100"
                  >
                    <FontAwesomeIcon icon={faChevronLeft} className="w-5 h-5" />
                  </button>
                  <button
                    onClick={nextImage}
                    className="absolute top-1/2 right-4 -translate-y-1/2 p-2 bg-white dark:bg-dark-card rounded-full shadow-lg hover:bg-gray-100"
                  >
                    <FontAwesomeIcon
                      icon={faChevronRight}
                      className="w-5 h-5"
                    />
                  </button>
                </>
              )}
              <div className="flex gap-2 mt-4 overflow-x-auto">
                {product.images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedImage(idx)}
                    className={`w-20 h-20 rounded-lg overflow-hidden flex-shrink-0 border-2 ${selectedImage === idx ? "border-primary-500" : "border-transparent"}`}
                  >
                    <img
                      src={img}
                      alt=""
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="text-sm text-gray-500 mb-1">{brandName}</div>
              <h1 className="text-3xl font-bold mb-4">{name}</h1>

              <div className="flex items-center gap-2 mb-4">
                {[...Array(5)].map((_, i) => (
                  <FontAwesomeIcon
                    key={i}
                    icon={faStar}
                    className={`w-5 h-5 ${i < 4 ? "text-yellow-400" : "text-gray-300"}`}
                  />
                ))}
                <span className="text-sm text-gray-500">(4.0)</span>
              </div>

              <div className="flex items-center gap-2 mb-6">
                <span className="px-3 py-1 bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 rounded-full text-sm">
                  {product.horsepowerLabel}
                </span>
                <span className="px-3 py-1 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300 rounded-full text-sm">
                  {product.condition}
                </span>
              </div>

              <div className="mb-6">
                {product.discountPrice &&
                product.discountPrice < product.price ? (
                  <div>
                    <span className="text-gray-400 line-through text-xl">
                      {formatPrice(product.price, lang)} {t("common.egp")}
                    </span>
                    <span className="text-green-600 dark:text-green-400 font-bold text-3xl block">
                      {formatPrice(product.discountPrice, lang)}{" "}
                      {t("common.egp")}
                    </span>
                  </div>
                ) : (
                  <span className="font-bold text-3xl">
                    {formatPrice(product.price, lang)} {t("common.egp")}
                  </span>
                )}
              </div>

              {!product.inStock && (
                <div className="mb-6 p-4 bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-300 rounded-lg">
                  {t("product.outOfStock")}
                </div>
              )}

              <button
                onClick={() => handleWhatsAppBuy(product, lang)}
                disabled={!product.inStock}
                className="w-full py-4 bg-green-600 hover:bg-green-700 text-white rounded-xl font-semibold text-lg flex items-center justify-center gap-3 transition-colors disabled:opacity-50"
              >
                <FontAwesomeIcon icon={faWhatsapp} className="w-6 h-6" />
                {t("product.buyNow")}
              </button>
              <p className="text-sm text-gray-500 dark:text-dark-muted text-center mt-2">
                {t("product.paymentHint")}
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 bg-white dark:bg-dark-card rounded-xl shadow-sm p-6">
            <h2 className="text-xl font-bold mb-4">
              {t("product.description")}
            </h2>
            <p className="text-gray-600 dark:text-dark-muted whitespace-pre-wrap">
              {description}
            </p>
          </div>

          <div className="bg-white dark:bg-dark-card rounded-xl shadow-sm p-6">
            <h2 className="text-xl font-bold mb-4">
              {t("product.specifications")}
            </h2>
            <table className="w-full">
              <tbody className="divide-y divide-gray-200 dark:divide-dark-border">
                {specs.coolingCapacity && (
                  <tr>
                    <td className="py-2 flex items-center gap-2">
                      <FontAwesomeIcon
                        icon={faTachometerAlt}
                        className="w-4 h-4"
                      />
                      {t("product.coolingCapacity")}
                    </td>
                    <td className="py-2 text-right">{specs.coolingCapacity}</td>
                  </tr>
                )}
                {specs.energyRating && (
                  <tr>
                    <td className="py-2 flex items-center gap-2">
                      <FontAwesomeIcon icon={faBolt} className="w-4 h-4" />
                      {t("product.energyRating")}
                    </td>
                    <td className="py-2 text-right">{specs.energyRating}</td>
                  </tr>
                )}
                {specs.type && (
                  <tr>
                    <td className="py-2 flex items-center gap-2">
                      <FontAwesomeIcon
                        icon={faTachometerAlt}
                        className="w-4 h-4"
                      />
                      {t("product.type")}
                    </td>
                    <td className="py-2 text-right">{specs.type}</td>
                  </tr>
                )}
                {specs.origin && (
                  <tr>
                    <td className="py-2 flex items-center gap-2">
                      <FontAwesomeIcon icon={faGlobe} className="w-4 h-4" />
                      {t("product.origin")}
                    </td>
                    <td className="py-2 text-right">{specs.origin}</td>
                  </tr>
                )}
                {specs.warranty && (
                  <tr>
                    <td className="py-2 flex items-center gap-2">
                      <FontAwesomeIcon icon={faShieldAlt} className="w-4 h-4" />
                      {t("product.warranty")}
                    </td>
                    <td className="py-2 text-right">{specs.warranty}</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {related.length > 0 && (
          <div className="mt-12">
            <h2 className="text-2xl font-bold mb-6">
              {t("product.relatedProducts")}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {related.map((p) => (
                <ProductCard key={p._id} product={p} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductDetail;
