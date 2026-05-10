const { validationResult } = require("express-validator");
const Product = require("../models/Product");
const cloudinary = require("../config/cloudinary").cloudinary;

exports.getProducts = async (req, res, next) => {
  try {
    const {
      brand,
      horsepower,
      minPrice,
      maxPrice,
      condition,
      inStock,
      search,
      page = 1,
      limit = 12,
      sort = "newest",
    } = req.query;

    const query = {};
    if (brand) query.brand = brand;
    if (horsepower) query.horsepower = Number(horsepower);
    if (minPrice || maxPrice) {
      query.price = {};
      if (minPrice) query.price.$gte = Number(minPrice);
      if (maxPrice) query.price.$lte = Number(maxPrice);
    }
    if (condition) query.condition = condition;
    if (inStock !== undefined) query.inStock = inStock === "true";
    if (search) {
      const Brand = require("../models/Brand");

      const searchRegex = new RegExp(search, "i");

      const matchedBrands = await Brand.find({
        $or: [{ name: searchRegex }, { nameAr: searchRegex }],
      }).select("_id");
      const brandIds = matchedBrands.map((b) => b._id);

      query.$or = [
        { nameEn: searchRegex },
        { nameAr: searchRegex },
        { descriptionEn: searchRegex },
        { descriptionAr: searchRegex },
        { brand: { $in: brandIds } },
      ];
    }

    let sortOption = { createdAt: -1 };
    if (sort === "price_asc") sortOption = { price: 1 };
    if (sort === "price_desc") sortOption = { price: -1 };
    if (sort === "popular") sortOption = { viewCount: -1 };

    const skip = (Number(page) - 1) * Number(limit);
    const totalProducts = await Product.countDocuments(query);
    const products = await Product.find(query)
      .populate("brand", "name nameAr logo")
      .sort(sortOption)
      .skip(skip)
      .limit(Number(limit));

    res.json({
      success: true,
      data: {
        products,
        totalProducts,
        totalPages: Math.ceil(totalProducts / Number(limit)),
        currentPage: Number(page),
      },
    });
  } catch (error) {
    next(error);
  }
};

exports.getFeaturedProducts = async (req, res, next) => {
  try {
    const products = await Product.find({ featured: true, inStock: true })
      .populate("brand", "name nameAr logo")
      .limit(6);
    res.json({ success: true, data: products });
  } catch (error) {
    next(error);
  }
};

exports.getProductBySlug = async (req, res, next) => {
  try {
    const mongoose = require("mongoose");
    const identifier = req.params.slug;
    let product;

    if (mongoose.Types.ObjectId.isValid(identifier)) {
      product = await Product.findById(identifier).populate(
        "brand",
        "name nameAr logo",
      );
    } else {
      product = await Product.findOneAndUpdate(
        { slug: identifier },
        { $inc: { viewCount: 1 } },
        { new: true },
      ).populate("brand", "name nameAr logo");
    }

    if (!product) {
      return res
        .status(404)
        .json({ success: false, message: "Product not found" });
    }
    res.json({ success: true, data: product });
  } catch (error) {
    next(error);
  }
};

exports.createProduct = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: "Validation failed",
        errors: errors.array(),
      });
    }

    if (typeof req.body.specifications === "string") {
      try {
        req.body.specifications = JSON.parse(req.body.specifications);
      } catch (e) {}
    }

    const images = req.files ? req.files.map((f) => f.path) : [];
    const productData = {
      ...req.body,
      images,
      mainImage: images[0] || req.body.mainImage || "",
    };

    const product = await Product.create(productData);
    const populated = await Product.findById(product._id).populate(
      "brand",
      "name nameAr logo",
    );
    res.status(201).json({ success: true, data: populated });
  } catch (error) {
    next(error);
  }
};

exports.updateProduct = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: "Validation failed",
        errors: errors.array(),
      });
    }

    const product = await Product.findById(req.params.id);
    if (!product) {
      return res
        .status(404)
        .json({ success: false, message: "Product not found" });
    }

    if (typeof req.body.specifications === "string") {
      try {
        req.body.specifications = JSON.parse(req.body.specifications);
      } catch (e) {}
    }

    if (req.files && req.files.length > 0) {
      req.body.images = req.files.map((f) => f.path);
      req.body.mainImage = req.body.images[0];
    }

    Object.assign(product, req.body);
    await product.save();
    const populated = await Product.findById(product._id).populate(
      "brand",
      "name nameAr logo",
    );
    res.json({ success: true, data: populated });
  } catch (error) {
    next(error);
  }
};

exports.deleteProduct = async (req, res, next) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      return res
        .status(404)
        .json({ success: false, message: "Product not found" });
    }

    for (const imageUrl of product.images) {
      const publicId = imageUrl.split("/").pop().split(".")[0];
      try {
        await cloudinary.uploader.destroy(`al-qesari/products/${publicId}`);
      } catch (e) {}
    }

    await Product.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: "Product deleted" });
  } catch (error) {
    next(error);
  }
};

exports.toggleStock = async (req, res, next) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      return res
        .status(404)
        .json({ success: false, message: "Product not found" });
    }
    product.inStock = !product.inStock;
    await product.save();
    res.json({ success: true, data: product });
  } catch (error) {
    next(error);
  }
};

exports.toggleFeatured = async (req, res, next) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      return res
        .status(404)
        .json({ success: false, message: "Product not found" });
    }
    product.featured = !product.featured;
    await product.save();
    res.json({ success: true, data: product });
  } catch (error) {
    next(error);
  }
};
