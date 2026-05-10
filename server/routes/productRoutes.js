const express = require("express");
const { body } = require("express-validator");
const router = express.Router();
const productController = require("../controllers/productController");
const auth = require("../middleware/authMiddleware");
const { productUpload } = require("../middleware/uploadMiddleware");

router.get("/", productController.getProducts);
router.get("/featured", productController.getFeaturedProducts);
router.get("/:slug", productController.getProductBySlug);

router.post(
  "/",
  auth,
  productUpload.array("images", 5),
  [
    body("nameAr").notEmpty().trim(),
    body("nameEn").notEmpty().trim(),
    body("brand").notEmpty(),
    body("horsepower").isNumeric(),
    body("horsepowerLabel").notEmpty(),
    body("condition").isIn(["ممتازة", "جيدة جداً", "جيدة"]),
    body("price").isNumeric(),
    body("discountPrice").optional({ nullable: true }).isNumeric(),
    body("mainImage").optional(),
  ],
  productController.createProduct,
);

router.put(
  "/:id",
  auth,
  productUpload.array("images", 5),
  [
    body("nameAr").optional().notEmpty().trim(),
    body("nameEn").optional().notEmpty().trim(),
    body("brand").optional(),
    body("price").optional().isNumeric(),
    body("discountPrice").optional({ nullable: true }).isNumeric(),
  ],
  productController.updateProduct,
);

router.delete("/:id", auth, productController.deleteProduct);
router.patch("/:id/toggle-stock", auth, productController.toggleStock);
router.patch("/:id/toggle-featured", auth, productController.toggleFeatured);

module.exports = router;
