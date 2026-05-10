const express = require("express");
const { body } = require("express-validator");
const router = express.Router();
const adminController = require("../controllers/adminController");
const auth = require("../middleware/authMiddleware");
const isSuperAdmin = require("../middleware/isSuperAdmin");

router.use(auth, isSuperAdmin);

router.get("/", adminController.getAdmins);

router.post(
  "/",
  [
    body("name").notEmpty().trim(),
    body("email").isEmail().normalizeEmail(),
    body("password").isLength({ min: 8 }),
    body("role").optional().isIn(["superadmin", "admin"]),
  ],
  adminController.createAdmin
);

router.patch("/:id/toggle", adminController.toggleAdmin);
router.delete("/:id", adminController.deleteAdmin);

module.exports = router;
