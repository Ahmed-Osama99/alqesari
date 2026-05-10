const mongoose = require("mongoose");

const productSchema = new mongoose.Schema(
  {
    nameAr: { type: String, required: true, trim: true },
    nameEn: { type: String, required: true, trim: true },
    descriptionAr: { type: String, required: true },
    descriptionEn: { type: String, required: true },
    brand: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Brand",
      required: true,
    },
    horsepower: { type: Number, required: true },
    horsepowerLabel: { type: String, required: true },
    condition: {
      type: String,
      enum: ["ممتازة", "جيدة جداً", "جيدة"],
      required: true,
    },
    price: { type: Number, required: true, min: 0 },
    discountPrice: { type: Number, default: null, min: 0 },
    images: [{ type: String }],
    mainImage: { type: String, required: true },
    inStock: { type: Boolean, default: true },
    featured: { type: Boolean, default: false },
    specifications: {
      coolingCapacity: { type: String, default: "" },
      energyRating: { type: String, default: "" },
      type: { type: String, enum: ["سبليت", "شباك", "كاسيت", ""], default: "" },
      origin: { type: String, default: "" },
      warranty: { type: String, default: "" },
    },
    slug: { type: String, unique: true },
    viewCount: { type: Number, default: 0 },
  },
  { timestamps: true },
);

productSchema.index({ brand: 1, horsepower: 1 });
productSchema.index(
  {
    nameAr: "text",
    nameEn: "text",
    descriptionAr: "text",
    descriptionEn: "text",
  },
  { name: "product_text_index" },
);

productSchema.pre("save", async function (next) {
  if (!this.slug || this.isModified("nameEn")) {
    let baseSlug = this.nameEn
      .toLowerCase()
      .replace(/[^a-z0-9\s-]/g, "")
      .replace(/\s+/g, "-")
      .replace(/-+/g, "-");

    const Product = mongoose.model("Product");
    let slug = baseSlug;
    let counter = 1;
    while (await Product.findOne({ slug })) {
      slug = baseSlug + "-" + counter++;
    }
    this.slug = slug;
  }
  next();
});

module.exports = mongoose.model("Product", productSchema);
