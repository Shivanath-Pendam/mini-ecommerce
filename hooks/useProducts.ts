import { useState, useCallback, useEffect, useRef } from 'react';
import { Product } from '@/types';
import productsData from '@/data/products.json';

interface UseProductsOptions {
  limit?: number;
  initialCategory?: string;
  initialSearch?: string;
}

export const useProducts = ({ limit = 8, initialCategory = '', initialSearch = '' }: UseProductsOptions = {}) => {
  const [products, setProducts] = useState<Product[]>([]);
  const [skip, setSkip] = useState(0);
  const [hasMore, setHasMore] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [isInitializing, setIsInitializing] = useState(true);
  
  // Track parameters to avoid render loops
  const currentParams = useRef({ category: initialCategory, search: initialSearch });

  const fetchProducts = useCallback((reset: boolean = false, currentCategory: string, currentSearch: string) => {
    setIsLoading(true);

    try {
      const currentSkip = reset ? 0 : skip;
      
      // Perform local filtering
      let filtered = (productsData.products as Product[]).filter((p) => {
        let match = true;
        // Category Filter
        if (currentCategory && currentCategory !== 'all') {
          if (p.category.toLowerCase() !== currentCategory.toLowerCase()) match = false;
        }
        // Search Filter
        if (currentSearch) {
          if (!p.title.toLowerCase().includes(currentSearch.toLowerCase()) &&
              !p.description.toLowerCase().includes(currentSearch.toLowerCase())) {
            match = false;
          }
        }
        return match;
      });

      // Pagination slice
      const fetchedProducts = filtered.slice(currentSkip, currentSkip + limit);

      setProducts(prev => {
        if (reset) return fetchedProducts;
        return [...prev, ...fetchedProducts];
      });

      setHasMore(currentSkip + limit < filtered.length);
      
      if (fetchedProducts.length > 0) {
        setSkip(currentSkip + limit);
      }

    } catch (err) {
      console.error("Local parse error", err);
    } finally {
      setIsLoading(false);
      setIsInitializing(false);
    }
  }, [limit, skip]); 

  // Initial load and filter changes
  useEffect(() => {
    setSkip(0);
    fetchProducts(true, currentParams.current.category, currentParams.current.search);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentParams.current.category, currentParams.current.search]);

  // Hook to change filters
  const updateFilters = useCallback((newCategory: string, newSearch: string) => {
    if (newCategory !== currentParams.current.category || newSearch !== currentParams.current.search) {
      currentParams.current = { category: newCategory, search: newSearch };
      setIsInitializing(true);
      setSkip(0); 
    }
  }, []);

  const loadMore = useCallback(() => {
    if (!isLoading && hasMore && !isInitializing) {
      fetchProducts(false, currentParams.current.category, currentParams.current.search);
    }
  }, [fetchProducts, isLoading, hasMore, isInitializing]);

  return {
    products,
    hasMore,
    isLoading,
    isInitializing,
    loadMore,
    updateFilters,
  };
};
