import api from "./api";

export const settingsService = {
  getWhatsAppNumber: () => api.get("/settings/whatsapp-number"),
  getWhatsAppNumbers: () => api.get("/settings/whatsapp-numbers"),
  updateWhatsAppNumbers: (data) => api.put("/settings/whatsapp-numbers", { whatsappNumbers: data }),
  getSiteInfo: () => api.get("/settings/site"),
  updateSiteInfo: (data) => api.put("/settings/site", data),
};

export const getWhatsAppNumber = () => settingsService.getWhatsAppNumber();
export const getWhatsAppNumbers = () => settingsService.getWhatsAppNumbers();
export const updateWhatsAppNumbers = (data) => settingsService.updateWhatsAppNumbers(data);
export const getSiteInfo = () => settingsService.getSiteInfo();
export const updateSiteInfo = (data) => settingsService.updateSiteInfo(data);
