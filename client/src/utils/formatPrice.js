export const formatPrice = (price, lang = "ar") => {
  return new Intl.NumberFormat(lang === "ar" ? "ar-EG" : "en-US").format(price);
};
