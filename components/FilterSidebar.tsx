"use client";
import React from 'react';
import { useRouter, useSearchParams } from 'next/navigation';

const categories = [
  { id: 'all', label: 'All Products' },
  { id: 'smartphones', label: 'Smartphones' },
  { id: 'laptops', label: 'Laptops' },
  { id: 'tablets', label: 'Tablets' },
  { id: 'mobile-accessories', label: 'Accessories' }
];

export const FilterSidebar = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const currentCategory = searchParams.get('category') || 'All';
  const currentSearch = searchParams.get('search') || '';

  const handleCategoryChange = (category: string) => {
    const params = new URLSearchParams();
    if (currentSearch) params.set('search', currentSearch);
    
    if (category !== 'All') {
      params.set('category', category.toLowerCase());
    }
    
    const query = params.toString();
    router.push(query ? `/products?${query}` : '/products');
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
      <h2 className="font-bold text-lg mb-4 text-gray-900 border-b border-gray-100 pb-2">
        Categories
      </h2>
      <ul className="space-y-2">
        {categories.map((cat) => {
          const isActive = currentCategory === cat.id || (cat.id === 'all' && !currentCategory);
          return (
            <li key={cat.id}>
              <button
                onClick={() => handleCategoryChange(cat.id)}
                className={`w-full text-left px-3 py-2 rounded-lg transition-colors ${
                  isActive 
                    ? 'bg-blue-50 text-blue-700 font-medium' 
                    : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                }`}
              >
                {cat.label}
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
};
