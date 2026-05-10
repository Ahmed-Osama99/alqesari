const jwt = require("jsonwebtoken");
const { validationResult } = require("express-validator");
const Admin = require("../models/Admin");

const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || "7d",
  });
};

exports.login = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: "Validation failed",
        errors: errors.array(),
      });
    }

    const { email, password } = req.body;
    const admin = await Admin.findOne({ email: email.trim().toLowerCase() });

    if (!admin || !(await admin.comparePassword(password.trim()))) {
      return res
        .status(401)
        .json({ success: false, message: "Invalid email or password" });
    }

    if (!admin.isActive) {
      return res
        .status(401)
        .json({ success: false, message: "Account is deactivated" });
    }

    const token = generateToken(admin._id);
    res.json({
      success: true,
      data: {
        token,
        admin: {
          id: admin._id,
          name: admin.name,
          email: admin.email,
          role: admin.role,
        },
      },
    });
  } catch (error) {
    next(error);
  }
};

exports.getMe = async (req, res, next) => {
  try {
    const admin = await Admin.findById(req.admin.id);
    res.json({ success: true, data: admin });
  } catch (error) {
    next(error);
  }
};

exports.changePassword = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: "Validation failed",
        errors: errors.array(),
      });
    }

    const { currentPassword, newPassword } = req.body;
    const admin = await Admin.findById(req.admin.id);

    if (!(await admin.comparePassword(currentPassword))) {
      return res
        .status(400)
        .json({ success: false, message: "Current password is incorrect" });
    }

    admin.password = newPassword;
    await admin.save();
    res.json({ success: true, message: "Password changed successfully" });
  } catch (error) {
    next(error);
  }
};
