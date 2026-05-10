const express = require("express");
const router = express.Router();
const settingsController = require("../controllers/settingsController");
const auth = require("../middleware/authMiddleware");

router.get("/whatsapp-number", settingsController.getWhatsAppNumber);
router.get("/site", settingsController.getSiteInfo);
router.get("/whatsapp-numbers", auth, settingsController.getWhatsAppNumbers);
router.put("/whatsapp-numbers", auth, settingsController.updateWhatsAppNumbers);
router.put("/site", auth, settingsController.updateSiteInfo);

module.exports = router;
