import { memo } from "react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import { faWhatsapp } from "@fortawesome/free-brands-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { formatPrice } from "../../utils/formatPrice";
import { handleWhatsAppBuy } from "../../utils/whatsapp";
import Badge from "./Badge";
import { useLanguage } from "../../context/LanguageContext";

const ProductCard = memo(({ product }) => {
  const { t } = useTranslation();
  const { lang } = useLanguage();

  const name = lang === "ar" ? product.nameAr : product.nameEn;
  const brandName = lang === "ar" ? product.brand?.nameAr : product.brand?.name;
  const conditionVariant =
    product.condition === "ممتازة" || product.condition === "Excellent"
      ? "success"
      : product.condition === "جيدة جدا" || product.condition === "Very Good"
      ? "info"
      : "warning";

  const onBuy = (e) => {
    e.preventDefault();
    e.stopPropagation();
    handleWhatsAppBuy(product, lang);
  };

  return (
    <div className="bg-gray-50 dark:bg-dark-card rounded-xl overflow-hidden shadow-md hover:shadow-lg transition-all duration-300 group">
      <Link to={`/product/${product.slug}`} className="block">
        <div className="relative aspect-square overflow-hidden">
          <img
            src={product.mainImage}
            alt={name}
            loading="lazy"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
          {!product.inStock && (
            <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
              <span className="text-white font-semibold">{t("product.outOfStock")}</span>
            </div>
          )}
          {product.featured && (
            <div className="absolute top-2 rtl:right-2 ltr:left-2">
              <Badge variant="warning"> {lang === "ar" ? "مميز" : "Featured"}</Badge>
            </div>
          )}
        </div>
      </Link>
      <div className="p-4">
        <div className="text-sm text-gray-500 dark:text-dark-muted mb-1">{brandName}</div>
        <Link to={`/product/${product.slug}`}>
          <h3 className="font-semibold text-lg mb-2 line-clamp-2 hover:text-primary-600 transition-colors">{name}</h3>
        </Link>
        <div className="flex items-center gap-2 mb-3">
          <Badge>{product.horsepowerLabel}</Badge>
          <Badge variant={conditionVariant}>{product.condition}</Badge>
          {product.specifications?.energyRating && (
            <Badge variant="info">{product.specifications.energyRating}</Badge>
          )}
        </div>
        <div className="mb-4">
          {product.discountPrice && product.discountPrice < product.price ? (
            <div>
              <span className="text-gray-400 line-through text-sm">{formatPrice(product.price, lang)} {t("common.egp")}</span>
              <span className="text-green-600 dark:text-green-400 font-bold text-xl block">{formatPrice(product.discountPrice, lang)} {t("common.egp")}</span>
            </div>
          ) : (
            <span className="font-bold text-xl">{formatPrice(product.price, lang)} {t("common.egp")}</span>
          )}
        </div>
        <button
          onClick={onBuy}
          disabled={!product.inStock}
          className="w-full py-2 px-4 bg-green-600 hover:bg-green-700 text-white rounded-lg flex items-center justify-center gap-2 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <FontAwesomeIcon icon={faWhatsapp} className="w-5 h-5" />
          {lang === "ar" ? "شراء وتركيب" : "Buy & Install"}
        </button>
        <p className="text-xs text-gray-500 dark:text-dark-muted text-center mt-2">
          {t("product.paymentHint")}
        </p>
      </div>
    </div>
  );
});

ProductCard.displayName = "ProductCard";

export default ProductCard;
