const isSuperAdmin = (req, res, next) => {
  if (req.admin.role !== "superadmin") {
    return res.status(403).json({ success: false, message: "Access denied. SuperAdmin only." });
  }
  next();
};

module.exports = isSuperAdmin;
