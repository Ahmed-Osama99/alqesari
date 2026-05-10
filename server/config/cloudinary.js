const cloudinary = require("cloudinary").v2;
const { CloudinaryStorage } = require("multer-storage-cloudinary");

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

const productStorage = new CloudinaryStorage({
  cloudinary,
  params: {
    folder: "al-qesari/products",
    allowed_formats: ["jpeg", "png", "webp"],
  },
});

const brandStorage = new CloudinaryStorage({
  cloudinary,
  params: {
    folder: "al-qesari/brands",
    allowed_formats: ["jpeg", "png", "webp"],
  },
});

module.exports = { cloudinary, productStorage, brandStorage };
