const { validationResult } = require("express-validator");
const Brand = require("../models/Brand");
const Product = require("../models/Product");

exports.getBrands = async (req, res, next) => {
  try {
    const brands = await Brand.find({ isActive: true }).sort({ nameAr: 1 });
    res.json({ success: true, data: brands });
  } catch (error) {
    next(error);
  }
};

exports.getAllBrands = async (req, res, next) => {
  try {
    const brands = await Brand.find().sort({ createdAt: -1 });
    res.json({ success: true, data: brands });
  } catch (error) {
    next(error);
  }
};

exports.createBrand = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ success: false, message: "Validation failed", errors: errors.array() });
    }

    const brandData = { ...req.body };
    if (req.file) brandData.logo = req.file.path;

    const brand = await Brand.create(brandData);
    res.status(201).json({ success: true, data: brand });
  } catch (error) {
    next(error);
  }
};

exports.updateBrand = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ success: false, message: "Validation failed", errors: errors.array() });
    }

    const brand = await Brand.findById(req.params.id);
    if (!brand) {
      return res.status(404).json({ success: false, message: "Brand not found" });
    }

    Object.assign(brand, req.body);
    if (req.file) brand.logo = req.file.path;
    await brand.save();
    res.json({ success: true, data: brand });
  } catch (error) {
    next(error);
  }
};

exports.deleteBrand = async (req, res, next) => {
  try {
    const brand = await Brand.findById(req.params.id);
    if (!brand) {
      return res.status(404).json({ success: false, message: "Brand not found" });
    }

    const productCount = await Product.countDocuments({ brand: req.params.id });
    if (productCount > 0) {
      return res.status(400).json({ success: false, message: "Cannot delete brand with linked products" });
    }

    brand.isActive = false;
    await brand.save();
    res.json({ success: true, message: "Brand deactivated" });
  } catch (error) {
    next(error);
  }
};

exports.toggleBrand = async (req, res, next) => {
  try {
    const brand = await Brand.findById(req.params.id);
    if (!brand) {
      return res.status(404).json({ success: false, message: "Brand not found" });
    }
    brand.isActive = !brand.isActive;
    await brand.save();
    res.json({ success: true, data: brand });
  } catch (error) {
    next(error);
  }
};
