import { useState } from "react";
import { useTranslation } from "react-i18next";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEye, faEyeSlash } from "@fortawesome/free-solid-svg-icons";
import { changePassword } from "../../services/adminService";
import toast from "react-hot-toast";

export default function ChangePassword() {
  const { i18n } = useTranslation();
  const isArabic = i18n.language === "ar";

  const [formData, setFormData] = useState({ currentPassword: "", newPassword: "", confirmPassword: "" });
  const [showPasswords, setShowPasswords] = useState({ current: false, new: false, confirm: false });
  const [loading, setLoading] = useState(false);


  const handleChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const toggleShow = (field) => {
    setShowPasswords(prev => ({ ...prev, [field]: !prev[field] }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (formData.newPassword.length < 8) {
      toast.error(isArabic ? "كلمة المرور الجديدة يجب أن تكون 8 أحرف على الأقل" : "New password must be at least 8 characters");
      return;
    }
    if (formData.newPassword !== formData.confirmPassword) {
      toast.error(isArabic ? "كلمات المرور غير متطابقة" : "Passwords do not match");
      return;
    }
    setLoading(true);
    try {
      await changePassword(formData.currentPassword, formData.newPassword);
      toast.success(isArabic ? "تم تغيير كلمة المرور بنجاح" : "Password changed successfully");
      setFormData({ currentPassword: "", newPassword: "", confirmPassword: "" });
    } catch (err) {
      toast.error(err.response?.data?.message || (isArabic ? "فشل تغيير كلمة المرور" : "Failed to change password"));
    } finally { setLoading(false); }
  };


  return (
    <div className="p-6 max-w-xl mx-auto">
      <h1 className="text-2xl font-bold text-gray-900 dark:text-dark-text mb-6">{isArabic ? "تغيير كلمة المرور" : "Change Password"}</h1>
      <form onSubmit={handleSubmit} className="bg-white dark:bg-dark-card rounded-lg shadow p-6 space-y-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-dark-text mb-1">{isArabic ? "كلمة المرور الحالية" : "Current Password"}</label>
          <div className="relative">
            <input type={showPasswords.current ? "text" : "password"} name="currentPassword" value={formData.currentPassword} onChange={handleChange} required
              className="w-full px-4 py-2 pr-10 border border-gray-300 dark:border-dark-border rounded-lg bg-white dark:bg-dark-bg text-gray-900 dark:text-dark-text" />
            <button type="button" onClick={() => toggleShow("current")}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
              <FontAwesomeIcon icon={showPasswords.current ? faEyeSlash : faEye} />
            </button>
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-dark-text mb-1">{isArabic ? "كلمة المرور الجديدة" : "New Password"}</label>
          <div className="relative">
            <input type={showPasswords.new ? "text" : "password"} name="newPassword" value={formData.newPassword} onChange={handleChange} required minLength={8}
              className="w-full px-4 py-2 pr-10 border border-gray-300 dark:border-dark-border rounded-lg bg-white dark:bg-dark-bg text-gray-900 dark:text-dark-text" />
            <button type="button" onClick={() => toggleShow("new")}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
              <FontAwesomeIcon icon={showPasswords.new ? faEyeSlash : faEye} />
            </button>
          </div>
          <p className="text-xs text-gray-500 mt-1">{isArabic ? "8 أحرف على الأقل" : "Minimum 8 characters"}</p>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-dark-text mb-1">{isArabic ? "تأكيد كلمة المرور الجديدة" : "Confirm New Password"}</label>
          <div className="relative">
            <input type={showPasswords.confirm ? "text" : "password"} name="confirmPassword" value={formData.confirmPassword} onChange={handleChange} required
              className="w-full px-4 py-2 pr-10 border border-gray-300 dark:border-dark-border rounded-lg bg-white dark:bg-dark-bg text-gray-900 dark:text-dark-text" />
            <button type="button" onClick={() => toggleShow("confirm")}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
              <FontAwesomeIcon icon={showPasswords.confirm ? faEyeSlash : faEye} />
            </button>
          </div>
        </div>
        <div className="flex justify-end pt-4">
          <button type="submit" disabled={loading}
            className="px-6 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 disabled:opacity-50 transition-colors">
            {loading ? "..." : (isArabic ? "حفظ كلمة المرور" : "Save Password")}
          </button>
        </div>
      </form>
    </div>
  );
}
