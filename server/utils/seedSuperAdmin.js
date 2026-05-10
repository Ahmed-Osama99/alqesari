// seed.js
require("dotenv").config({
  path: require("path").resolve(__dirname, "../.env"),
});
const mongoose = require("mongoose");
const Admin = require("../models/Admin");

const seedSuperAdmin = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("Connected to MongoDB");

    const existingAdmin = await Admin.findOne({ role: "superadmin" });
    if (existingAdmin) {
      console.log(
        "SuperAdmin already exists. Updating credentials from .env...",
      );
      existingAdmin.email = process.env.SUPER_ADMIN_EMAIL.trim().toLowerCase();
      existingAdmin.password = process.env.SUPER_ADMIN_PASSWORD.trim();
      await existingAdmin.save();
      console.log("SuperAdmin updated successfully!");
    } else {
      await Admin.create({
        name: "Super Admin",
        email: process.env.SUPER_ADMIN_EMAIL.trim().toLowerCase(),
        password: process.env.SUPER_ADMIN_PASSWORD.trim(),
        role: "superadmin",
        createdBy: null,
      });
      console.log("SuperAdmin created successfully!");
    }

    await mongoose.disconnect();
    process.exit(0);
  } catch (error) {
    console.error("Seed error:", error);
    process.exit(1);
  }
};

seedSuperAdmin();
