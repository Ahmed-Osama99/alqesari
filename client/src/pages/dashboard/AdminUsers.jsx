import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPlus, faPen, faTrash, faToggleOn, faToggleOff, faDice } from "@fortawesome/free-solid-svg-icons";
import { getAdmins, createAdmin, deleteAdmin, toggleAdmin } from "../../services/adminService";
import { useAuth } from "../../context/AuthContext";
import LoadingSpinner from "../../components/ui/LoadingSpinner";
import ConfirmModal from "../../components/ui/ConfirmModal";
import toast from "react-hot-toast";

const generatePassword = () => {
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%&*";
  return Array.from({ length: 12 }, () => chars[Math.floor(Math.random() * chars.length)]).join("");
};

export default function AdminUsers() {
  const { i18n } = useTranslation();
  const { admin: currentAdmin } = useAuth();
  const isArabic = i18n.language === "ar";

  const [admins, setAdmins] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState({ open: false });
  const [deleteModal, setDeleteModal] = useState({ open: false, adminId: null });
  const [formData, setFormData] = useState({ name: "", email: "", password: "", role: "admin" });
  const [saving, setSaving] = useState(false);

  useEffect(() => { fetchAdmins(); }, []);
  const fetchAdmins = async () => {
    try {
      const res = await getAdmins();
      setAdmins(res.data.data || []);
    } catch (err) {
      console.error(err);
      toast.error(isArabic ? "فشل تحميل المسؤولين" : "Failed to load admins");
    } finally { setLoading(false); }
  };

  const openModal = () => {
    setFormData({ name: "", email: "", password: generatePassword(), role: "admin" });
    setModal({ open: true });
  };
  const closeModal = () => setModal({ open: false });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.password) {
      toast.error(isArabic ? "يرجى ملء جميع الحقول" : "Please fill all fields");
      return;
    }
    if (formData.password.length < 8) {
      toast.error(isArabic ? "كلمة المرور يجب أن تكون 8 أحرف على الأقل" : "Password must be at least 8 characters");
      return;
    }
    setSaving(true);
    try {
      await createAdmin(formData);
      toast.success(isArabic ? "تم إنشاء المسؤول بنجاح" : "Admin created successfully");
      fetchAdmins();
      closeModal();
    } catch (err) {
      toast.error(err.response?.data?.message || (isArabic ? "فشل إنشاء المسؤول" : "Failed to create admin"));
    } finally { setSaving(false); }
  };
  const handleDelete = async () => {
    if (!deleteModal.adminId) return;
    try {
      await deleteAdmin(deleteModal.adminId);
      toast.success(isArabic ? "تم حذف المسؤول" : "Admin deleted");
      fetchAdmins();
    } catch (err) {
      toast.error(err.response?.data?.message || (isArabic ? "فشل حذف المسؤول" : "Failed to delete admin"));
    } finally { setDeleteModal({ open: false, adminId: null }); }
  };
  const handleToggle = async (adminId) => {
    try {
      await toggleAdmin(adminId);
      toast.success(isArabic ? "تم تحديث الحالة" : "Status updated");
      fetchAdmins();
    } catch (err) {
      toast.error(err.response?.data?.message || (isArabic ? "فشل تحديث الحالة" : "Failed to update status"));
    }
  };


  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-dark-text">{isArabic ? "المسؤولون" : "Admins"}</h1>
        <button onClick={openModal} className="flex items-center gap-2 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700">
          <FontAwesomeIcon icon={faPlus} />{isArabic ? "إضافة مسؤول" : "Add Admin"}
        </button>
      </div>
      {loading ? <LoadingSpinner /> : (
        <div className="bg-white dark:bg-dark-card rounded-lg shadow overflow-hidden">
          <table className="w-full">
            <thead className="bg-gray-50 dark:bg-dark-bg">
              <tr>
                <th className="px-4 py-3 text-start text-sm font-medium text-gray-500 dark:text-dark-muted">{isArabic ? "الاسم" : "Name"}</th>
                <th className="px-4 py-3 text-start text-sm font-medium text-gray-500 dark:text-dark-muted">{isArabic ? "البريد الإلكتروني" : "Email"}</th>
                <th className="px-4 py-3 text-start text-sm font-medium text-gray-500 dark:text-dark-muted">{isArabic ? "الدور" : "Role"}</th>
                <th className="px-4 py-3 text-start text-sm font-medium text-gray-500 dark:text-dark-muted">{isArabic ? "الحالة" : "Status"}</th>
                <th className="px-4 py-3 text-start text-sm font-medium text-gray-500 dark:text-dark-muted">{isArabic ? "الإجراءات" : "Actions"}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 dark:divide-dark-border">
              {admins.length === 0 ? (
                <tr><td colSpan={5} className="px-4 py-8 text-center text-gray-500 dark:text-dark-muted">{isArabic ? "لا يوجد مسؤولون" : "No admins found"}</td></tr>
              ) : admins.map(a => (
                <tr key={a._id} className="hover:bg-gray-50 dark:hover:bg-dark-bg">
                  <td className="px-4 py-3 text-sm text-gray-900 dark:text-dark-text">{a.name}</td>
                  <td className="px-4 py-3 text-sm text-gray-500 dark:text-dark-muted">{a.email}</td>
                  <td className="px-4 py-3 text-sm"><span className={`px-2 py-1 rounded text-xs font-medium ${a.role === "superadmin" ? "bg-purple-100 text-purple-800" : "bg-blue-100 text-blue-800"}`}>{a.role === "superadmin" ? (isArabic ? "مدير رئيسي" : "SuperAdmin") : (isArabic ? "مسؤول" : "Admin")}</span></td>
                  <td className="px-4 py-3">
                    <button onClick={() => handleToggle(a._id)} disabled={a._id === currentAdmin?.id}
                      className={`text-2xl ${a.isActive ? "text-green-500" : "text-gray-300 dark:text-gray-600"} ${a._id === currentAdmin?.id ? "opacity-50 cursor-not-allowed" : ""}`}>
                      <FontAwesomeIcon icon={a.isActive ? faToggleOn : faToggleOff} />
                    </button>
                  </td>
                  <td className="px-4 py-3">
                    <button onClick={() => setDeleteModal({ open: true, adminId: a._id })}
                      disabled={a._id === currentAdmin?.id || a.role === "superadmin"}
                      className="p-2 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/30 rounded disabled:opacity-50 disabled:cursor-not-allowed" title={isArabic ? "حذف" : "Delete"}>
                      <FontAwesomeIcon icon={faTrash} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {modal.open && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white dark:bg-dark-card rounded-lg shadow-lg p-6 w-full max-w-md">
            <h2 className="text-xl font-bold text-gray-900 dark:text-dark-text mb-4">{isArabic ? "إضافة مسؤول جديد" : "Add New Admin"}</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-dark-text mb-1">{isArabic ? "الاسم *" : "Name *"}</label>
                <input type="text" value={formData.name} onChange={e => setFormData(p => ({ ...p, name: e.target.value }))} required
                  className="w-full px-4 py-2 border border-gray-300 dark:border-dark-border rounded-lg bg-white dark:bg-dark-bg text-gray-900 dark:text-dark-text" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-dark-text mb-1">{isArabic ? "البريد الإلكتروني *" : "Email *"}</label>
                <input type="email" value={formData.email} onChange={e => setFormData(p => ({ ...p, email: e.target.value }))} required
                  className="w-full px-4 py-2 border border-gray-300 dark:border-dark-border rounded-lg bg-white dark:bg-dark-bg text-gray-900 dark:text-dark-text" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-dark-text mb-1">{isArabic ? "كلمة المرور *" : "Password *"}</label>
                <div className="flex gap-2">
                  <input type="text" value={formData.password} onChange={e => setFormData(p => ({ ...p, password: e.target.value }))} required minLength={8}
                    className="flex-1 px-4 py-2 border border-gray-300 dark:border-dark-border rounded-lg bg-white dark:bg-dark-bg text-gray-900 dark:text-dark-text" />
                  <button type="button" onClick={() => setFormData(p => ({ ...p, password: generatePassword() }))}
                    className="px-3 py-2 border border-gray-300 dark:border-dark-border rounded-lg hover:bg-gray-50 dark:hover:bg-dark-bg" title={isArabic ? "توليد كلمة مرور" : "Generate password"}>
                    <FontAwesomeIcon icon={faDice} />
                  </button>
                </div>
                <p className="text-xs text-gray-500 mt-1">{isArabic ? "8 أحرف على الأقل" : "Minimum 8 characters"}</p>
              </div>
              <div className="flex justify-end gap-3 pt-4">
                <button type="button" onClick={closeModal} className="px-4 py-2 border border-gray-300 dark:border-dark-border text-gray-700 dark:text-dark-text rounded-lg hover:bg-gray-50 dark:hover:bg-dark-bg">{isArabic ? "إلغاء" : "Cancel"}</button>
                <button type="submit" disabled={saving} className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 disabled:opacity-50">{saving ? "..." : (isArabic ? "إنشاء" : "Create")}</button>
              </div>
            </form>
          </div>
        </div>
      )}

      <ConfirmModal
        isOpen={deleteModal.open}
        onClose={() => setDeleteModal({ open: false, adminId: null })}
        onConfirm={handleDelete}
        title={isArabic ? "حذف المسؤول" : "Delete Admin"}
        message={isArabic ? "هل أنت متأكد من حذف هذا المسؤول؟" : "Are you sure you want to delete this admin?"}
        confirmText={isArabic ? "حذف" : "Delete"}
        cancelText={isArabic ? "إلغاء" : "Cancel"}
      />
    </div>
  );
}
