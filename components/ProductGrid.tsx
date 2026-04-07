"use client";
import React, { useEffect } from 'react';
import { Product } from '@/types';
import { ProductCard } from '@/components/ProductCard';
import { useInfiniteScroll } from '@/hooks/useInfiniteScroll';
import { useProducts } from '@/hooks/useProducts';
import { AnimatedWrapper } from '@/components/AnimatedWrapper';

interface ProductGridProps {
  initialCategory: string;
  initialSearch: string;
}

export const ProductGrid = ({ initialCategory, initialSearch }: ProductGridProps) => {
  const { products, hasMore, isLoading, loadMore, updateFilters, isInitializing } = useProducts({
    limit: 8,
    initialCategory,
    initialSearch
  });

  // When URL triggers different initial props, update our hook
  useEffect(() => {
    updateFilters(initialCategory, initialSearch);
  }, [initialCategory, initialSearch, updateFilters]);

  const displayProducts = products;

  const { observerTarget } = useInfiniteScroll({
    onLoadMore: loadMore,
    hasMore,
    isLoading,
    threshold: 0.1,
  });

  if (displayProducts.length === 0 && !isLoading && !isInitializing) {
    return (
      <AnimatedWrapper animation="fade-in">
        <div className="bg-gray-50 border border-gray-300 rounded-xl p-12 text-center shadow-sm">
          <h3 className="text-xl font-bold text-gray-900 mb-2">No products found</h3>
          <p className="text-gray-900">Try adjusting your filters or search query.</p>
        </div>
      </AnimatedWrapper>
    );
  }

  return (
    <div className="flex flex-col">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {displayProducts.map((product, i) => (
          <AnimatedWrapper key={product.id} animation="scale-up" delay={(i % 8) * 0.05}>
            <ProductCard product={product} />
          </AnimatedWrapper>
        ))}
      </div>

      {hasMore && (
        <div 
          ref={observerTarget} 
          className="flex justify-center p-8 mt-4 min-h-[100px]"
        >
          {(isLoading || isInitializing) && (
            <div className="flex items-center gap-2 text-blue-600 bg-white px-4 py-2 rounded-full shadow-sm border border-gray-200">
              <svg className="animate-spin h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              <span className="font-semibold text-gray-900">Loading more products...</span>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
