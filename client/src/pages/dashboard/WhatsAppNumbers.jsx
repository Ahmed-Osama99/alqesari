import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPlus, faTrash, faSave } from "@fortawesome/free-solid-svg-icons";
import { getWhatsAppNumbers, updateWhatsAppNumbers } from "../../services/settingsService";
import LoadingSpinner from "../../components/ui/LoadingSpinner";
import toast from "react-hot-toast";

export default function WhatsAppNumbers() {
  const { i18n } = useTranslation();
  const isArabic = i18n.language === "ar";

  const [numbers, setNumbers] = useState([{ number: "", label: "", isActive: true }]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);


  useEffect(() => { fetchNumbers(); }, []);

  const fetchNumbers = async () => {
    try {
      const res = await getWhatsAppNumbers();
      if (res.data.data && res.data.data.length > 0) {
        setNumbers(res.data.data);
      }
    } catch (err) {
      console.error(err);
    } finally { setLoading(false); }
  };

  const addNumber = () => {
    setNumbers(prev => [...prev, { number: "", label: "", isActive: true }]);
  };

  const removeNumber = (index) => {
    setNumbers(prev => prev.filter((_, i) => i !== index));
  };


  const updateNumber = (index, field, value) => {
    setNumbers(prev => prev.map((n, i) => i === index ? { ...n, [field]: value } : n));
  };

  const handleSave = async () => {
    const validNumbers = numbers.filter(n => n.number.trim());
    if (validNumbers.length === 0) {
      toast.error(isArabic ? "يرجى إدخال رقم واتساب واحد على الأقل" : "Please enter at least one WhatsApp number");
      return;
    }
    setSaving(true);
    try {
      await updateWhatsAppNumbers(validNumbers);
      toast.success(isArabic ? "تم حفظ الأرقام بنجاح" : "Numbers saved successfully");
    } catch (err) {
      toast.error(err.response?.data?.message || (isArabic ? "فشل حفظ الأرقام" : "Failed to save numbers"));
    } finally { setSaving(false); }
  };


  if (loading) return <LoadingSpinner />;


  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold text-gray-900 dark:text-dark-text mb-2">{isArabic ? "أرقام واتساب" : "WhatsApp Numbers"}</h1>
      <p className="text-gray-500 dark:text-dark-muted mb-6 text-sm">{isArabic ? "عند وجود أكثر من رقم نشط، سيتم توزيع الطلبات تلقائياً بالتساوي بين الأرقام" : "When multiple active numbers exist, requests will be distributed equally"}</p>


      <div className="bg-white dark:bg-dark-card rounded-lg shadow p-6">
        <div className="space-y-4">
          {numbers.map((num, index) => (
            <div key={index} className="flex flex-col md:flex-row gap-4 items-start md:items-center p-4 bg-gray-50 dark:bg-dark-bg rounded-lg">
              <div className="flex-1 w-full">
                <label className="block text-xs text-gray-500 mb-1">{isArabic ? "رقم الواتساب" : "WhatsApp Number"}</label>
                <input type="text" value={num.number} onChange={e => updateNumber(index, "number", e.target.value)}
                  placeholder="+201147480962"
                  className="w-full px-4 py-2 border border-gray-300 dark:border-dark-border rounded-lg bg-white dark:bg-dark-card text-gray-900 dark:text-dark-text" />
              </div>
              <div className="flex-1 w-full">
                <label className="block text-xs text-gray-500 mb-1">{isArabic ? "الوصف" : "Label"}</label>
                <input type="text" value={num.label} onChange={e => updateNumber(index, "label", e.target.value)}
                  placeholder={isArabic ? "مثال: المبيعات 1" : "e.g. Sales 1"}
                  className="w-full px-4 py-2 border border-gray-300 dark:border-dark-border rounded-lg bg-white dark:bg-dark-card text-gray-900 dark:text-dark-text" />
              </div>
              <div className="flex items-center gap-3 pt-4 md:pt-0">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" checked={num.isActive} onChange={e => updateNumber(index, "isActive", e.target.checked)}
                    className="w-4 h-4 rounded" />
                  <span className="text-sm text-gray-600 dark:text-dark-text">{isArabic ? "نشط" : "Active"}</span>
                </label>
                <button onClick={() => removeNumber(index)}
                  className="p-2 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/30 rounded transition-colors"
                  title={isArabic ? "حذف" : "Delete"}>
                  <FontAwesomeIcon icon={faTrash} />
                </button>
              </div>
            </div>
          ))}
        </div>

        <button onClick={addNumber}
          className="mt-4 flex items-center gap-2 px-4 py-2 border-2 border-dashed border-gray-300 dark:border-dark-border text-gray-600 dark:text-dark-text rounded-lg hover:border-primary-600 hover:text-primary-600 transition-colors">
          <FontAwesomeIcon icon={faPlus} />
          {isArabic ? "إضافة رقم جديد" : "Add New Number"}
        </button>

        <div className="mt-6 pt-6 border-t border-gray-200 dark:border-dark-border flex justify-end">
          <button onClick={handleSave} disabled={saving}
            className="flex items-center gap-2 px-6 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 disabled:opacity-50 transition-colors">
            <FontAwesomeIcon icon={faSave} />
            {saving ? "..." : (isArabic ? "حفظ الكل" : "Save All")}
          </button>
        </div>
      </div>
    </div>
  );
}
