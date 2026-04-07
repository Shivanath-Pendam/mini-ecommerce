import React from 'react';
import { FilterSidebar } from '@/components/FilterSidebar';
import dynamic from 'next/dynamic';
import { Metadata } from 'next';

const ProductGrid = dynamic(() => import('@/components/ProductGrid').then(mod => mod.ProductGrid));

export const metadata: Metadata = {
  title: 'Products | ElectroMart',
  description: 'Browse our extensive collection of premium electronics including laptops, phones, smartwatches and headphones.',
};

type tParams = Promise<{ [key: string]: string | string[] | undefined }>;

interface ProductsPageProps {
  searchParams: tParams;
}

export default async function ProductsPage({ searchParams }: ProductsPageProps) {
  const searchValues = await searchParams;
  
  const categoryFilter = typeof searchValues.category === 'string' ? searchValues.category.toLowerCase() : '';
  const searchQuery = typeof searchValues.search === 'string' ? searchValues.search.toLowerCase() : '';

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          {categoryFilter && categoryFilter !== 'all' 
            ? `${categoryFilter.charAt(0).toUpperCase() + categoryFilter.slice(1)}` 
            : 'All Products'}
        </h1>
        {searchQuery && (
          <p className="text-gray-600">Showing results for "{searchQuery}"</p>
        )}
      </div>

      <div className="flex flex-col md:flex-row gap-8">
        <aside className="w-full md:w-64 shrink-0">
          <FilterSidebar />
        </aside>
        
        <div className="flex-1">
          <ProductGrid 
            initialCategory={categoryFilter} 
            initialSearch={searchQuery} 
          />
        </div>
      </div>
    </div>
  );
}
