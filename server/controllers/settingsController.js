const Settings = require("../models/Settings");

exports.getWhatsAppNumber = async (req, res, next) => {
  try {
    let settings = await Settings.findOne();
    if (!settings) {
      settings = await Settings.create({});
    }

    const activeNumbers = settings.whatsappNumbers.filter((n) => n.isActive);
    if (activeNumbers.length === 0) {
      return res.status(404).json({ success: false, message: "No active WhatsApp numbers" });
    }

    const idx = settings.currentWhatsappIndex % activeNumbers.length;
    const selected = activeNumbers[idx];
    
    await Settings.updateOne({}, { $inc: { currentWhatsappIndex: 1 } });

    res.json({ success: true, data: { number: selected.number, label: selected.label } });
  } catch (error) {
    next(error);
  }
};

exports.getWhatsAppNumbers = async (req, res, next) => {
  try {
    let settings = await Settings.findOne();
    if (!settings) {
      settings = await Settings.create({});
    }
    res.json({ success: true, data: settings.whatsappNumbers });
  } catch (error) {
    next(error);
  }
};

exports.updateWhatsAppNumbers = async (req, res, next) => {
  try {
    let settings = await Settings.findOne();
    if (!settings) {
      settings = await Settings.create({});
    }
    settings.whatsappNumbers = req.body.whatsappNumbers;
    settings.currentWhatsappIndex = 0;
    await settings.save();
    res.json({ success: true, data: settings.whatsappNumbers });
  } catch (error) {
    next(error);
  }
};

exports.getSiteInfo = async (req, res, next) => {
  try {
    let settings = await Settings.findOne();
    if (!settings) {
      settings = await Settings.create({});
    }
    res.json({
      success: true,
      data: { siteNameAr: settings.siteNameAr, siteNameEn: settings.siteNameEn },
    });
  } catch (error) {
    next(error);
  }
};

exports.updateSiteInfo = async (req, res, next) => {
  try {
    let settings = await Settings.findOne();
    if (!settings) {
      settings = await Settings.create({});
    }
    Object.assign(settings, req.body);
    await settings.save();
    res.json({ success: true, data: settings });
  } catch (error) {
    next(error);
  }
};
