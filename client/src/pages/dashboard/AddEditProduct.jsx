import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import {
  createProduct,
  updateProduct,
  getProduct,
} from "../../services/productService";
import { getBrands } from "../../services/brandService";
import LoadingSpinner from "../../components/ui/LoadingSpinner";
import toast from "react-hot-toast";

const horsepowerOptions = [
  { value: 1, label: "1 حصان" },
  { value: 1.5, label: "1.5 حصان" },
  { value: 2, label: "2 حصان" },
  { value: 2.25, label: "2.25 حصان" },
  { value: 3, label: "3 حصان" },
];
const conditionOptions = ["ممتازة", "جيدة جداً", "جيدة"];
const typeOptions = ["سبليت", "شباك", "كاسيت", ""];

export default function AddEditProduct() {
  const { i18n } = useTranslation();
  const navigate = useNavigate();
  const { id } = useParams();
  const isEdit = Boolean(id);
  const isArabic = i18n.language === "ar";

  const [formData, setFormData] = useState({
    nameAr: "",
    nameEn: "",
    brand: "",
    horsepower: "",
    condition: "",
    price: "",
    discountPrice: "",
    images: [],
    descriptionAr: "",
    descriptionEn: "",
    inStock: true,
    featured: false,
    specifications: {
      coolingCapacity: "",
      energyRating: "",
      type: "",
      origin: "",
      warranty: "",
    },
  });
  const [brands, setBrands] = useState([]);
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(isEdit);

  useEffect(() => {
    fetchBrands();
    if (isEdit) fetchProduct();
  }, []);

  const fetchBrands = async () => {
    try {
      const res = await getBrands();
      setBrands(res.data.data || []);
    } catch (err) {
      console.error(err);
    }
  };
  const fetchProduct = async () => {
    try {
      const res = await getProduct(id);
      const p = res.data.data;
      setFormData({
        nameAr: p.nameAr || "",
        nameEn: p.nameEn || "",
        brand: p.brand?._id || p.brand || "",
        horsepower: p.horsepower || "",
        condition: p.condition || "",
        price: p.price || "",
        discountPrice: p.discountPrice || "",
        images: p.images || [],
        descriptionAr: p.descriptionAr || "",
        descriptionEn: p.descriptionEn || "",
        inStock: p.inStock ?? true,
        featured: p.featured ?? false,
        specifications:
          (typeof p.specifications === "string"
            ? JSON.parse(p.specifications)
            : p.specifications) || {},
      });
    } catch (err) {
      console.error(err);
      toast.error("Failed to load product");
    } finally {
      setFetching(false);
    }
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    if (name.startsWith("spec.")) {
      const key = name.replace("spec.", "");
      setFormData((prev) => ({
        ...prev,
        specifications: { ...prev.specifications, [key]: value },
      }));
    } else {
      setFormData((prev) => ({
        ...prev,
        [name]: type === "checkbox" ? checked : value,
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (
      !formData.nameAr ||
      !formData.nameEn ||
      !formData.brand ||
      !formData.horsepower ||
      !formData.price
    ) {
      toast.error(
        isArabic
          ? "يرجى ملء جميع الحقول المطلوبة"
          : "Please fill all required fields",
      );
      return;
    }
    if (
      formData.discountPrice &&
      Number(formData.discountPrice) >= Number(formData.price)
    ) {
      toast.error(
        isArabic
          ? "سعر الخصم يجب أن يكون أقل من السعر الأساسي"
          : "Discount price must be less than base price",
      );
      return;
    }
    setLoading(true);
    try {
      const hpOption = horsepowerOptions.find(
        (h) => String(h.value) === String(formData.horsepower),
      );
      const payload = {
        ...formData,
        horsepower: Number(formData.horsepower),
        horsepowerLabel: hpOption
          ? hpOption.label
          : formData.horsepower + "حصان",
        price: Number(formData.price),
        discountPrice: formData.discountPrice
          ? Number(formData.discountPrice)
          : null,
      };
      if (isEdit) await updateProduct(id, payload);
      else await createProduct(payload);
      toast.success(
        isArabic
          ? isEdit
            ? "تم تحديث المنتج"
            : "تم إنشاء المنتج"
          : isEdit
            ? "Product updated"
            : "Product created",
      );
      navigate("/admin/dashboard/products");
    } catch (err) {
      toast.error(
        err.response?.data?.message ||
          (isArabic ? "فشل حفظ المنتج" : "Failed to save product"),
      );
    } finally {
      setLoading(false);
    }
  };

  if (fetching) return <LoadingSpinner />;

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold text-gray-900 dark:text-dark-text mb-6">
        {isArabic
          ? isEdit
            ? "تعديل المنتج"
            : "إضافة منتج جديد"
          : isEdit
            ? "Edit Product"
            : "Add New Product"}
      </h1>
      <form
        onSubmit={handleSubmit}
        className="bg-white dark:bg-dark-card rounded-lg shadow p-6 space-y-6"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-dark-text mb-1">
              الاسم بالعربية *
            </label>
            <input
              type="text"
              name="nameAr"
              value={formData.nameAr}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border border-gray-300 dark:border-dark-border rounded-lg bg-white dark:bg-dark-bg text-gray-900 dark:text-dark-text"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-dark-text mb-1">
              Name in English *
            </label>
            <input
              type="text"
              name="nameEn"
              value={formData.nameEn}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border border-gray-300 dark:border-dark-border rounded-lg bg-white dark:bg-dark-bg text-gray-900 dark:text-dark-text"
            />
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-dark-text mb-1">
              {isArabic ? "الماركة" : "Brand"} *
            </label>
            <select
              name="brand"
              value={formData.brand}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border border-gray-300 dark:border-dark-border rounded-lg bg-white dark:bg-dark-bg text-gray-900 dark:text-dark-text"
            >
              <option value="">
                {isArabic ? "اختر الماركة" : "Select Brand"}
              </option>
              {brands.map((b) => (
                <option key={b._id} value={b._id}>
                  {isArabic ? b.nameAr : b.name}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-dark-text mb-1">
              {isArabic ? "القدرة" : "Horsepower"} *
            </label>
            <select
              name="horsepower"
              value={formData.horsepower}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border border-gray-300 dark:border-dark-border rounded-lg bg-white dark:bg-dark-bg text-gray-900 dark:text-dark-text"
            >
              <option value="">{isArabic ? "اختر القدرة" : "Select HP"}</option>
              {horsepowerOptions.map((h) => (
                <option key={h.value} value={h.value}>
                  {h.label}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-dark-text mb-1">
              {isArabic ? "الحالة" : "Condition"} *
            </label>
            <select
              name="condition"
              value={formData.condition}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border border-gray-300 dark:border-dark-border rounded-lg bg-white dark:bg-dark-bg text-gray-900 dark:text-dark-text"
            >
              <option value="">
                {isArabic ? "اختر الحالة" : "Select Condition"}
              </option>
              {conditionOptions.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-dark-text mb-1">
              {isArabic ? "السعر الأساسي (ج.م)" : "Base Price (EGP)"} *
            </label>
            <input
              type="number"
              name="price"
              value={formData.price}
              onChange={handleChange}
              required
              min="0"
              className="w-full px-4 py-2 border border-gray-300 dark:border-dark-border rounded-lg bg-white dark:bg-dark-bg text-gray-900 dark:text-dark-text"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-dark-text mb-1">
              {isArabic ? "سعر الخصم (ج.م)" : "Discount Price (EGP)"}
            </label>
            <input
              type="number"
              name="discountPrice"
              value={formData.discountPrice}
              onChange={handleChange}
              min="0"
              className="w-full px-4 py-2 border border-gray-300 dark:border-dark-border rounded-lg bg-white dark:bg-dark-bg text-gray-900 dark:text-dark-text"
            />
            <p className="text-xs text-gray-500 mt-1">
              {isArabic
                ? "إذا أضفت سعراً هنا، سيظهر للمستخدم السعر القديم مشطوباً والسعر الجديد بالأخضر"
                : "If set, original price crossed out, discount in green"}
            </p>
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-dark-text mb-1">
            {isArabic ? "الوصف بالعربية" : "Description in Arabic"}
          </label>
          <textarea
            name="descriptionAr"
            value={formData.descriptionAr}
            onChange={handleChange}
            rows="4"
            className="w-full px-4 py-2 border border-gray-300 dark:border-dark-border rounded-lg bg-white dark:bg-dark-bg text-gray-900 dark:text-dark-text"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-dark-text mb-1">
            {isArabic ? "الوصف بالإنجليزية" : "Description in English"}
          </label>
          <textarea
            name="descriptionEn"
            value={formData.descriptionEn}
            onChange={handleChange}
            rows="4"
            className="w-full px-4 py-2 border border-gray-300 dark:border-dark-border rounded-lg bg-white dark:bg-dark-bg text-gray-900 dark:text-dark-text"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-dark-text mb-1">
            {isArabic
              ? "صور المنتج (ارفع صورة واحدة على الأقل)"
              : "Product Images (Upload at least one)"}
          </label>
          <input
            type="file"
            multiple
            accept="image/*"
            onChange={(e) =>
              setFormData((p) => ({ ...p, images: Array.from(e.target.files) }))
            }
            className="w-full px-4 py-2 border border-gray-300 dark:border-dark-border rounded-lg bg-white dark:bg-dark-bg text-gray-900 dark:text-dark-text"
          />
        </div>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-dark-text mb-1">
              {isArabic ? "تبريد (BTU)" : "Cooling (BTU)"}
            </label>
            <input
              type="text"
              name="spec.coolingCapacity"
              value={formData.specifications.coolingCapacity || ""}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 dark:border-dark-border rounded-lg bg-white dark:bg-dark-bg text-gray-900 dark:text-dark-text"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-dark-text mb-1">
              {isArabic ? "معدل الطاقة" : "Energy Rating"}
            </label>
            <input
              type="text"
              name="spec.energyRating"
              value={formData.specifications.energyRating || ""}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 dark:border-dark-border rounded-lg bg-white dark:bg-dark-bg text-gray-900 dark:text-dark-text"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-dark-text mb-1">
              {isArabic ? "النوع" : "Type"}
            </label>
            <select
              name="spec.type"
              value={formData.specifications.type || ""}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 dark:border-dark-border rounded-lg bg-white dark:bg-dark-bg text-gray-900 dark:text-dark-text"
            >
              <option value="">
                {isArabic ? "اختر النوع" : "Select Type"}
              </option>
              {typeOptions
                .filter((t) => t)
                .map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-dark-text mb-1">
              {isArabic ? "المصدر" : "Origin"}
            </label>
            <input
              type="text"
              name="spec.origin"
              value={formData.specifications.origin || ""}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 dark:border-dark-border rounded-lg bg-white dark:bg-dark-bg text-gray-900 dark:text-dark-text"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-dark-text mb-1">
              {isArabic ? "الضمان" : "Warranty"}
            </label>
            <input
              type="text"
              name="spec.warranty"
              value={formData.specifications.warranty || ""}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 dark:border-dark-border rounded-lg bg-white dark:bg-dark-bg text-gray-900 dark:text-dark-text"
            />
          </div>
        </div>
        <div className="flex items-center gap-6">
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              name="inStock"
              checked={formData.inStock}
              onChange={handleChange}
              className="w-4 h-4 rounded border-gray-300"
            />
            <span className="text-gray-700 dark:text-dark-text">
              {isArabic ? "متوفر في المخزون" : "In Stock"}
            </span>
          </label>
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              name="featured"
              checked={formData.featured}
              onChange={handleChange}
              className="w-4 h-4 rounded border-gray-300"
            />
            <span className="text-gray-700 dark:text-dark-text">
              {isArabic ? "منتج مميز" : "Featured"}
            </span>
          </label>
        </div>
        <div className="flex items-center gap-4 pt-4 border-t border-gray-200 dark:border-dark-border">
          <button
            type="submit"
            disabled={loading}
            className="px-6 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 disabled:opacity-50 transition-colors flex items-center gap-2"
          >
            {loading && <LoadingSpinner />}
            {isArabic ? "حفظ المنتج" : "Save Product"}
          </button>
          <button
            type="button"
            onClick={() => navigate("/admin/dashboard/products")}
            className="px-6 py-2 border border-gray-300 dark:border-dark-border text-gray-700 dark:text-dark-text rounded-lg hover:bg-gray-50 dark:hover:bg-dark-bg transition-colors"
          >
            {isArabic ? "إلغاء" : "Cancel"}
          </button>
        </div>
      </form>
    </div>
  );
}
