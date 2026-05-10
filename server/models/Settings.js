const mongoose = require("mongoose");

const settingsSchema = new mongoose.Schema(
  {
    whatsappNumbers: [
      {
        number: { type: String, required: true },
        label: { type: String, default: "" },
        isActive: { type: Boolean, default: true },
      },
    ],
    currentWhatsappIndex: { type: Number, default: 0 },
    siteNameAr: { type: String, default: "???????" },
    siteNameEn: { type: String, default: "Al Qesari" },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Settings", settingsSchema);
