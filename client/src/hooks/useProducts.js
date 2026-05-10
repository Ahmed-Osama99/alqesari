import { useState, useEffect } from "react";
import { productService } from "../services/productService";

export const useProducts = (params = {}) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [pagination, setPagination] = useState({ totalProducts: 0, totalPages: 1, currentPage: 1 });

  const fetchProducts = async (queryParams = {}) => {
    try {
      setLoading(true);
      const res = await productService.getAll({ ...params, ...queryParams });
      setProducts(res.data.data.products);
      setPagination(res.data.data);
    } catch (err) {
      setError(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  return { products, loading, error, pagination, refetch: fetchProducts };
};
