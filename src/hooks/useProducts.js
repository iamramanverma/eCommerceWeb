import { useState, useEffect } from 'react';
import { productService } from '../services/products';

export const useProducts = (category = null, searchQuery = null) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        setError(null);

        let data;
        
        if (searchQuery) {
          data = await productService.searchProducts(searchQuery);
        } else if (category && category !== 'all') {
          data = await productService.getProductsByCategory(category);
        } else {
          data = await productService.getAllProducts();
        }

        setProducts(data);
      } catch (err) {
        console.error('Error fetching products:', err);
        setError(err.message || 'Failed to fetch products');
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [category, searchQuery]);

  const refreshProducts = async () => {
    try {
      setLoading(true);
      setError(null);
      
      let data;
      if (searchQuery) {
        data = await productService.searchProducts(searchQuery);
      } else if (category && category !== 'all') {
        data = await productService.getProductsByCategory(category);
      } else {
        data = await productService.getAllProducts();
      }
      
      setProducts(data);
    } catch (err) {
      console.error('Error refreshing products:', err);
      setError(err.message || 'Failed to refresh products');
    } finally {
      setLoading(false);
    }
  };

  return {
    products,
    loading,
    error,
    refreshProducts
  };
};