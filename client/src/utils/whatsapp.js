import api from "../services/api";

export const handleWhatsAppBuy = async (product, lang = "ar") => {
  try {
    const res = await api.get("/settings/whatsapp-number");
    const number = res.data.data.number.replace(/\D/g, "");

    const productName = lang === "ar" ? product.nameAr : product.nameEn;
    const brandName =
      lang === "ar" ? product.brand?.nameAr : product.brand?.name;
    const priceText = product.discountPrice
      ? `${product.discountPrice} ${lang === "ar" ? "جنيها (بعد الخصم)" : "EGP (after discount)"}`
      : `${product.price} ${lang === "ar" ? "جنيها" : "EGP"}`;
    const conditionText =
      lang === "ar"
        ? product.condition
        : product.condition === "ممتازة"
          ? "Excellent"
          : product.condition === "جيدة جدا"
            ? "Very Good"
            : "Good";

    const msgAr =
      "السلام عليكم" +
      "\n" +
      "انا مهتم بشراء:" +
      "\n\n" +
      productName +
      "*" +
      "\n" +
      "من النوع: " +
      brandName +
      "\n" +
      "القدرة: " +
      product.horsepowerLabel +
      "\n" +
      ": السعر" +
      priceText +
      "\n" +
      "\n\n" +
      "ممكن تفاصيل الدفع والتركيب";

    const msgEn =
      "Hello" +
      "\n" +
      "I am interested in:" +
      "\n\n" +
      productName +
      "*" +
      "\n" +
      " Brand: " +
      brandName +
      "\n" +
      " Power: " +
      product.horsepowerLabel +
      "\n" +
      "Price: " +
      priceText +
      "\n" +
      "\n\n" +
      "Please send payment and installation details. Thank you!";

    const message = lang === "ar" ? msgAr : msgEn;
    const url =
      "https://wa.me/" + number + "?text=" + encodeURIComponent(message);
    window.open(url, "_blank");
  } catch (err) {
    console.error("WhatsApp routing error:", err);
  }
};
