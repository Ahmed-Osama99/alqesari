const { validationResult } = require("express-validator");
const Admin = require("../models/Admin");

exports.getAdmins = async (req, res, next) => {
  try {
    const admins = await Admin.find().select("-password").sort({ createdAt: -1 });
    res.json({ success: true, data: admins });
  } catch (error) {
    next(error);
  }
};

exports.createAdmin = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ success: false, message: "Validation failed", errors: errors.array() });
    }

    const { name, email, password, role } = req.body;
    const existing = await Admin.findOne({ email: email.toLowerCase() });
    if (existing) {
      return res.status(400).json({ success: false, message: "Email already exists" });
    }

    const admin = await Admin.create({
      name,
      email: email.toLowerCase(),
      password,
      role: role || "admin",
      createdBy: req.admin.id,
    });
    res.status(201).json({ success: true, data: { ...admin.toObject() } });
  } catch (error) {
    next(error);
  }
};

exports.toggleAdmin = async (req, res, next) => {
  try {
    const admin = await Admin.findById(req.params.id);
    if (!admin) {
      return res.status(404).json({ success: false, message: "Admin not found" });
    }

    if (admin._id.equals(req.admin.id)) {
      return res.status(400).json({ success: false, message: "Cannot deactivate yourself" });
    }

    if (admin.role === "superadmin") {
      return res.status(400).json({ success: false, message: "Cannot deactivate a superadmin" });
    }

    admin.isActive = !admin.isActive;
    await admin.save();
    res.json({ success: true, data: admin });
  } catch (error) {
    next(error);
  }
};

exports.deleteAdmin = async (req, res, next) => {
  try {
    const admin = await Admin.findById(req.params.id);
    if (!admin) {
      return res.status(404).json({ success: false, message: "Admin not found" });
    }

    if (admin._id.equals(req.admin.id)) {
      return res.status(400).json({ success: false, message: "Cannot delete yourself" });
    }

    if (admin.role === "superadmin") {
      return res.status(400).json({ success: false, message: "Cannot delete a superadmin" });
    }

    await Admin.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: "Admin deleted" });
  } catch (error) {
    next(error);
  }
};
