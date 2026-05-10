const express = require("express");
const { body } = require("express-validator");
const router = express.Router();
const brandController = require("../controllers/brandController");
const auth = require("../middleware/authMiddleware");
const { brandUpload } = require("../middleware/uploadMiddleware");

router.get("/", brandController.getBrands);
router.get("/all", auth, brandController.getAllBrands);

router.post(
  "/",
  auth,
  brandUpload.single("logo"),
  [
    body("name").notEmpty().trim(),
    body("nameAr").notEmpty().trim(),
  ],
  brandController.createBrand
);

router.put(
  "/:id",
  auth,
  brandUpload.single("logo"),
  [
    body("name").optional().notEmpty().trim(),
    body("nameAr").optional().notEmpty().trim(),
  ],
  brandController.updateBrand
);

router.delete("/:id", auth, brandController.deleteBrand);
router.patch("/:id/toggle", auth, brandController.toggleBrand);

module.exports = router;
