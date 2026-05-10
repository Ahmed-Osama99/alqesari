import { useState, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faPen, faTrash, faBox, faStar, faPlus, faSearch, faImage, faXmark
} from '@fortawesome/free-solid-svg-icons';
import { getProducts, deleteProduct, toggleStock, toggleFeatured } from '../../services/productService';
import { getBrands } from '../../services/brandService';
import LoadingSpinner from '../../components/ui/LoadingSpinner';
import ConfirmModal from '../../components/ui/ConfirmModal';
import toast from 'react-hot-toast';
import { formatPrice } from '../../utils/formatPrice';

export default function Products() {
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();
  const isArabic = i18n.language === 'ar';

  const [products, setProducts] = useState([]);
  const [brands, setBrands] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deleteModal, setDeleteModal] = useState({ open: false, productId: null });
  const [searchTerm, setSearchTerm] = useState('');
  const [filterBrand, setFilterBrand] = useState('');
  const [filterInStock, setFilterInStock] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalProducts, setTotalProducts] = useState(0);

  useEffect(() => {
    fetchBrands();
    fetchProducts();
  }, []);


  useEffect(() => {
    fetchProducts();
  }, [currentPage, filterBrand, filterInStock]);

  const fetchBrands = async () => {
    try {
      const res = await getBrands();
      setBrands(res.data.data || []);
    } catch (err) {
      console.error(err);
    }
  };


  const fetchProducts = async () => {
    setLoading(true);
    try {
      const params = { page: currentPage, limit: 12 };
      if (filterBrand) params.brand = filterBrand;
      if (filterInStock) params.inStock = filterInStock === 'true';
      if (searchTerm) params.search = searchTerm;
      const res = await getProducts(params);
      setProducts(res.data.data.products || []);
      setTotalPages(res.data.data.totalPages || 1);
      setTotalProducts(res.data.data.totalProducts || 0);
    } catch (err) {
      console.error(err);
      toast.error(t('Error fetching products'));
    } finally {
      setLoading(false);
    }
  };

  const brandMap = useMemo(() => {
    return brands.reduce((acc, brand) => {
      acc[brand._id] = brand;
      return acc;
    }, {});
  }, [brands]);

  const filteredProducts = useMemo(() => {
    if (!searchTerm) return products;
    return products.filter(p =>
      (p.nameAr || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
      (p.nameEn || '').toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [products, searchTerm]);


  const handleDelete = async () => {
    if (!deleteModal.productId) return;
    try {
      await deleteProduct(deleteModal.productId);
      toast.success(isArabic ? 'تم حذف المنتج بنجاح' : 'Product deleted successfully');
      fetchProducts();
    } catch (err) {
      toast.error(err.response?.data?.message || (isArabic ? 'فشل حذف المنتج' : 'Failed to delete product'));
    } finally {
      setDeleteModal({ open: false, productId: null });
    }
  };

  const handleToggleStock = async (productId) => {
    try {
      await toggleStock(productId);
      toast.success(isArabic ? 'تم تحديث المخزون' : 'Stock status updated');
      fetchProducts();
    } catch (err) {
      toast.error(err.response?.data?.message || (isArabic ? 'فشل تحديث المخزون' : 'Failed to update stock'));
    }
  };


  const handleToggleFeatured = async (productId) => {
    try {
      await toggleFeatured(productId);
      toast.success(isArabic ? 'تم تحديث المميزة' : 'Featured status updated');
      fetchProducts();
    } catch (err) {
      toast.error(err.response?.data?.message || (isArabic ? 'فشل تحديث المميزة' : 'Failed to update featured'));
    }
  };

  return (
    <div className="p-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-dark-text">
          {isArabic ? 'المنتجات' : 'Products'}
        </h1>
        <button
          onClick={() => navigate('/admin/dashboard/products/new')}
          className="flex items-center gap-2 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
        >
          <FontAwesomeIcon icon={faPlus} />
          {isArabic ? 'إضافة منتج جديد' : 'Add New Product'}
        </button>
      </div>

      <div className="bg-white dark:bg-dark-card rounded-lg shadow p-4 mb-6">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative">
            <FontAwesomeIcon
              icon={faSearch}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            />
            <input
              type="text"
              placeholder={isArabic ? 'بحث بالاسم...' : 'Search by name...'}
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                setCurrentPage(1);
              }}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-dark-border rounded-lg bg-white dark:bg-dark-bg text-gray-900 dark:text-dark-text"
            />
          </div>
          <select
            value={filterBrand}
            onChange={(e) => {
              setFilterBrand(e.target.value);
              setCurrentPage(1);
            }}
            className="px-4 py-2 border border-gray-300 dark:border-dark-border rounded-lg bg-white dark:bg-dark-bg text-gray-900 dark:text-dark-text"
          >
            <option value="">{isArabic ? 'جميع الماركات' : 'All Brands'}</option>
            {brands.map(brand => (
              <option key={brand._id} value={brand._id}>
                {isArabic ? brand.nameAr : brand.nameEn}
              </option>
            ))}
          </select>
          <select
            value={filterInStock}
            onChange={(e) => {
              setFilterInStock(e.target.value);
              setCurrentPage(1);
            }}
            className="px-4 py-2 border border-gray-300 dark:border-dark-border rounded-lg bg-white dark:bg-dark-bg text-gray-900 dark:text-dark-text"
          >
            <option value="">{isArabic ? 'جميع المنتجات' : 'All Products'}</option>
            <option value="true">{isArabic ? 'متوفر' : 'In Stock'}</option>
            <option value="false">{isArabic ? 'نفذ من المخزون' : 'Out of Stock'}</option>
          </select>
        </div>
      </div>


      {loading ? (
        <LoadingSpinner />
      ) : (
        <>
          <div className="bg-white dark:bg-dark-card rounded-lg shadow overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 dark:bg-dark-bg">
                  <tr>
                    <th className="px-4 py-3 text-start text-sm font-medium text-gray-500 dark:text-dark-muted">
                      {isArabic ? 'الصورة' : 'Image'}
                    </th>
                    <th className="px-4 py-3 text-start text-sm font-medium text-gray-500 dark:text-dark-muted">
                      {isArabic ? 'الاسم' : 'Name'}
                    </th>
                    <th className="px-4 py-3 text-start text-sm font-medium text-gray-500 dark:text-dark-muted">
                      {isArabic ? 'الماركة' : 'Brand'}
                    </th>
                    <th className="px-4 py-3 text-start text-sm font-medium text-gray-500 dark:text-dark-muted">
                      {isArabic ? 'القدرة' : 'HP'}
                    </th>
                    <th className="px-4 py-3 text-start text-sm font-medium text-gray-500 dark:text-dark-muted">
                      {isArabic ? 'السعر' : 'Price'}
                    </th>
                    <th className="px-4 py-3 text-start text-sm font-medium text-gray-500 dark:text-dark-muted">
                      {isArabic ? 'الحالة' : 'Condition'}
                    </th>
                    <th className="px-4 py-3 text-start text-sm font-medium text-gray-500 dark:text-dark-muted">
                      {isArabic ? 'المخزون' : 'Stock'}
                    </th>
                    <th className="px-4 py-3 text-start text-sm font-medium text-gray-500 dark:text-dark-muted">
                      {isArabic ? 'مميز' : 'Featured'}
                    </th>
                    <th className="px-4 py-3 text-start text-sm font-medium text-gray-500 dark:text-dark-muted">
                      {isArabic ? 'الإجراءات' : 'Actions'}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 dark:divide-dark-border">
                  {filteredProducts.length === 0 ? (
                    <tr>
                      <td colSpan={9} className="px-4 py-8 text-center text-gray-500 dark:text-dark-muted">
                        {isArabic ? 'لا توجد منتجات' : 'No products found'}
                      </td>
                    </tr>
                  ) : (
                    filteredProducts.map(product => (
                      <tr key={product._id} className="hover:bg-gray-50 dark:hover:bg-dark-bg">
                        <td className="px-4 py-3">
                          {product.mainImage ? (
                            <img
                              src={product.mainImage}
                              alt={isArabic ? product.nameAr : product.nameEn}
                              className="w-12 h-12 object-cover rounded"
                            />
                          ) : (
                            <div className="w-12 h-12 bg-gray-200 dark:bg-dark-bg rounded flex items-center justify-center">
                              <FontAwesomeIcon icon={faImage} className="text-gray-400" />
                            </div>
                          )}
                        </td>
                        <td className="px-4 py-3 text-sm text-gray-900 dark:text-dark-text">
                          {isArabic ? product.nameAr : product.nameEn}
                        </td>
                        <td className="px-4 py-3 text-sm text-gray-500 dark:text-dark-muted">
                          {brandMap[product.brand] ? (isArabic ? brandMap[product.brand].nameAr : brandMap[product.brand].nameEn) : '-'}
                        </td>
                        <td className="px-4 py-3 text-sm text-gray-500 dark:text-dark-muted">
                          {product.horsepowerLabel}
                        </td>
                        <td className="px-4 py-3 text-sm">
                          {product.discountPrice ? (
                            <div>
                              <span className="text-red-500 line-through">{formatPrice(product.price)} </span>
                              <span className="text-green-600 font-semibold">{formatPrice(product.discountPrice)}</span>
                            </div>
                          ) : (
                            <span className="text-gray-900 dark:text-dark-text">{formatPrice(product.price)}</span>
                          )}
                        </td>
                        <td className="px-4 py-3 text-sm text-gray-500 dark:text-dark-muted">
                          {product.condition}
                        </td>
                        <td className="px-4 py-3">
                          <button
                            onClick={() => handleToggleStock(product._id)}
                            className={`px-2 py-1 rounded text-xs font-medium ${product.inStock ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200' : 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'}`}
                          >
                            {product.inStock ? (isArabic ? 'متوفر' : 'In Stock') : (isArabic ? 'نفذ' : 'Out')}
                          </button>
                        </td>
                        <td className="px-4 py-3">
                          <FontAwesomeIcon
                            icon={faStar}
                            onClick={() => handleToggleFeatured(product._id)}
                            className={`cursor-pointer text-xl ${product.featured ? 'text-yellow-500' : 'text-gray-300 dark:text-gray-600'}`}
                          />
                        </td>
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => navigate(`/admin/dashboard/products/edit/${product._id}`)}
                              className="p-2 text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/30 rounded"
                              title={isArabic ? 'تعديل' : 'Edit'}
                            >
                              <FontAwesomeIcon icon={faPen} />
                            </button>
                            <button
                              onClick={() => setDeleteModal({ open: true, productId: product._id })}
                              className="p-2 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/30 rounded"
                              title={isArabic ? 'حذف' : 'Delete'}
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
          </div>

          {totalPages > 1 && (
            <div className="flex justify-center items-center gap-2 mt-6">
              <button
                onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                disabled={currentPage === 1}
                className="px-3 py-1 rounded border border-gray-300 dark:border-dark-border disabled:opacity-50 hover:bg-gray-50 dark:hover:bg-dark-bg"
              >
                {isArabic ? 'السابق' : 'Prev'}
              </button>
              <span className="text-gray-600 dark:text-dark-muted">
                {currentPage} / {totalPages}
              </span>
              <button
                onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                disabled={currentPage === totalPages}
                className="px-3 py-1 rounded border border-gray-300 dark:border-dark-border disabled:opacity-50 hover:bg-gray-50 dark:hover:bg-dark-bg"
              >
                {isArabic ? 'التالي' : 'Next'}
              </button>
            </div>
          )}
        </>
      )}

      <ConfirmModal
        isOpen={deleteModal.open}
        onClose={() => setDeleteModal({ open: false, productId: null })}
        onConfirm={handleDelete}
        title={isArabic ? 'حذف المنتج' : 'Delete Product'}
        message={isArabic ? 'هل أنت متأكد من حذف هذا المنتج؟' : 'Are you sure you want to delete this product?'}
        confirmText={isArabic ? 'حذف' : 'Delete'}
        cancelText={isArabic ? 'إلغاء' : 'Cancel'}
      />
    </div>
  );
}
