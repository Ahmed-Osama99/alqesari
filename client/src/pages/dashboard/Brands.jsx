import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faPen,
  faTrash,
  faPlus,
  faToggleOn,
  faToggleOff,
  faImage,
} from "@fortawesome/free-solid-svg-icons";
import {
  getAllBrands as getBrands,
  createBrand,
  updateBrand,
  deleteBrand,
  toggleBrand,
} from "../../services/brandService";
import LoadingSpinner from "../../components/ui/LoadingSpinner";
import ConfirmModal from "../../components/ui/ConfirmModal";
import toast from "react-hot-toast";

export default function Brands() {
  const { i18n } = useTranslation();
  const isArabic = i18n.language === "ar";

  const [brands, setBrands] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState({ open: false, brand: null });
  const [deleteModal, setDeleteModal] = useState({
    open: false,
    brandId: null,
  });
  const [formData, setFormData] = useState({
    nameAr: "",
    name: "",
    logo: "",
  });
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    fetchBrands();
  }, []);

  const fetchBrands = async () => {
    try {
      const res = await getBrands();
      setBrands(res.data.data || []);
    } catch (err) {
      console.error(err);
      toast.error(isArabic ? "فشل تحميل الماركات" : "Failed to load brands");
    } finally {
      setLoading(false);
    }
  };

  const openModal = (brand = null) => {
    setFormData(
      brand
        ? { nameAr: brand.nameAr, name: brand.name, logo: brand.logo || "" }
        : { nameAr: "", name: "", logo: "" },
    );
    setModal({ open: true, brand });
  };
  const closeModal = () => setModal({ open: false, brand: null });

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.nameAr || !formData.name) {
      toast.error(isArabic ? "يرجى ملء جميع الحقول" : "Please fill all fields");
      return;
    }

    setSaving(true);
    try {
      if (modal.brand) {
        await updateBrand(modal.brand._id, formData);
        toast.success(isArabic ? "تم تحديث الماركة" : "Brand updated");
      } else {
        await createBrand(formData);
        toast.success(isArabic ? "تم إنشاء الماركة" : "Brand created");
      }

      fetchBrands();
      closeModal();
    } catch (err) {
      toast.error(
        err.response?.data?.message ||
          (isArabic ? "فشل حفظ الماركة" : "Failed to save brand"),
      );
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!deleteModal.brandId) return;
    try {
      await deleteBrand(deleteModal.brandId);
      toast.success(isArabic ? "تم حذف الماركة" : "Brand deleted");
      fetchBrands();
    } catch (err) {
      toast.error(
        err.response?.data?.message ||
          (isArabic
            ? "لا يمكن حذف الماركة لوجود منتجات مرتبطة"
            : "Cannot delete brand with linked products"),
      );
    } finally {
      setDeleteModal({ open: false, brandId: null });
    }
  };

  const handleToggle = async (brandId) => {
    try {
      await toggleBrand(brandId);
      toast.success(isArabic ? "تم تحديث الحالة" : "Status updated");
      fetchBrands();
    } catch (err) {
      toast.error(
        err.response?.data?.message ||
          (isArabic ? "فشل تحديث الحالة" : "Failed to update status"),
      );
    }
  };

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-dark-text">
          {isArabic ? "الماركات" : "Brands"}
        </h1>
        <button
          onClick={() => openModal()}
          className="flex items-center gap-2 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700"
        >
          <FontAwesomeIcon icon={faPlus} />
          {isArabic ? "إضافة ماركة" : "Add Brand"}
        </button>
      </div>

      {loading ? (
        <LoadingSpinner />
      ) : (
        <div className="bg-white dark:bg-dark-card rounded-lg shadow overflow-hidden">
          <table className="w-full">
            <thead className="bg-gray-50 dark:bg-dark-bg">
              <tr>
                <th className="px-4 py-3 text-start text-sm font-medium text-gray-500 dark:text-dark-muted">
                  {isArabic ? "الشعار" : "Logo"}
                </th>
                <th className="px-4 py-3 text-start text-sm font-medium text-gray-500 dark:text-dark-muted">
                  {isArabic ? "الاسم العربي" : "Arabic Name"}
                </th>
                <th className="px-4 py-3 text-start text-sm font-medium text-gray-500 dark:text-dark-muted">
                  {isArabic ? "الاسم الإنجليزي" : "English Name"}
                </th>
                <th className="px-4 py-3 text-start text-sm font-medium text-gray-500 dark:text-dark-muted">
                  {isArabic ? "الحالة" : "Status"}
                </th>
                <th className="px-4 py-3 text-start text-sm font-medium text-gray-500 dark:text-dark-muted">
                  {isArabic ? "الإجراءات" : "Actions"}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 dark:divide-dark-border">
              {brands.length === 0 ? (
                <tr>
                  <td
                    colSpan={5}
                    className="px-4 py-8 text-center text-gray-500 dark:text-dark-muted"
                  >
                    {isArabic ? "لا توجد ماركات" : "No brands found"}
                  </td>
                </tr>
              ) : (
                brands.map((brand) => (
                  <tr
                    key={brand._id}
                    className="hover:bg-gray-50 dark:hover:bg-dark-bg"
                  >
                    <td className="px-4 py-3">
                      {brand.logo ? (
                        <img
                          src={brand.logo}
                          alt={brand.nameAr}
                          className="w-10 h-10 object-contain rounded"
                        />
                      ) : (
                        <div className="w-10 h-10 bg-gray-200 dark:bg-dark-bg rounded flex items-center justify-center">
                          <FontAwesomeIcon
                            icon={faImage}
                            className="text-gray-400"
                          />
                        </div>
                      )}
                    </td>
                    <td className="px-4 py-3 text-sm text-gray-900 dark:text-dark-text">
                      {brand.nameAr}
                    </td>
                    <td className="px-4 py-3 text-sm text-gray-500 dark:text-dark-muted">
                      {brand.name}
                    </td>
                    <td className="px-4 py-3">
                      <button
                        onClick={() => handleToggle(brand._id)}
                        className={`text-2xl ${brand.isActive ? "text-green-500" : "text-gray-300 dark:text-gray-600"}`}
                      >
                        <FontAwesomeIcon
                          icon={brand.isActive ? faToggleOn : faToggleOff}
                        />
                      </button>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => openModal(brand)}
                          className="p-2 text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/30 rounded"
                          title={isArabic ? "تعديل" : "Edit"}
                        >
                          <FontAwesomeIcon icon={faPen} />
                        </button>
                        <button
                          onClick={() =>
                            setDeleteModal({ open: true, brandId: brand._id })
                          }
                          className="p-2 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/30 rounded"
                          title={isArabic ? "حذف" : "Delete"}
                        >
                          <FontAwesomeIcon icon={faTrash} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      )}

      {modal.open && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white dark:bg-dark-card rounded-lg shadow-lg p-6 w-full max-w-md">
            <h2 className="text-xl font-bold text-gray-900 dark:text-dark-text mb-4">
              {isArabic
                ? modal.brand
                  ? "تعديل الماركة"
                  : "إضافة ماركة جديدة"
                : modal.brand
                  ? "Edit Brand"
                  : "Add Brand"}
            </h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-dark-text mb-1">
                  {isArabic ? "الشعار" : "Logo"}
                </label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) =>
                    setFormData((p) => ({ ...p, logo: e.target.files[0] }))
                  }
                  className="w-full px-4 py-2 border border-gray-300 dark:border-dark-border rounded-lg bg-white dark:bg-dark-bg text-gray-900 dark:text-dark-text"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-dark-text mb-1">
                  {isArabic ? "الاسم بالعربية *" : "Arabic Name *"}
                </label>
                <input
                  type="text"
                  value={formData.nameAr}
                  onChange={(e) =>
                    setFormData((p) => ({ ...p, nameAr: e.target.value }))
                  }
                  required
                  className="w-full px-4 py-2 border border-gray-300 dark:border-dark-border rounded-lg bg-white dark:bg-dark-bg text-gray-900 dark:text-dark-text"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-dark-text mb-1">
                  {isArabic ? "الاسم بالإنجليزية *" : "English Name *"}
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData((p) => ({ ...p, name: e.target.value }))
                  }
                  required
                  className="w-full px-4 py-2 border border-gray-300 dark:border-dark-border rounded-lg bg-white dark:bg-dark-bg text-gray-900 dark:text-dark-text"
                />
              </div>
              <div className="flex justify-end gap-3 pt-4">
                <button
                  type="button"
                  onClick={closeModal}
                  className="px-4 py-2 border border-gray-300 dark:border-dark-border text-gray-700 dark:text-dark-text rounded-lg hover:bg-gray-50 dark:hover:bg-dark-bg"
                >
                  {isArabic ? "إلغاء" : "Cancel"}
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 disabled:opacity-50"
                >
                  {saving ? "..." : isArabic ? "حفظ" : "Save"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <ConfirmModal
        isOpen={deleteModal.open}
        onClose={() => setDeleteModal({ open: false, brandId: null })}
        onConfirm={handleDelete}
        title={isArabic ? "حذف الماركة" : "Delete Brand"}
        message={
          isArabic
            ? "هل أنت متأكد من حذف هذه الماركة؟"
            : "Are you sure you want to delete this brand?"
        }
        confirmText={isArabic ? "حذف" : "Delete"}
        cancelText={isArabic ? "إلغاء" : "Cancel"}
      />
    </div>
  );
}
