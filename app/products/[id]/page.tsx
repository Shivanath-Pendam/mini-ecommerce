import React from 'react';
import { Product } from '@/types';
import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { AddToCartButton } from './AddToCartButton';
import { ImageGallery } from './ImageGallery';
import { AnimatedWrapper } from '@/components/AnimatedWrapper';
import Link from 'next/link';

// Load directly from local JSON file
import productsData from '@/data/products.json';

type tParams = Promise<{ id: string }>;

export async function generateMetadata({ params }: { params: tParams }): Promise<Metadata> {
  const { id } = await params;
  const product = (productsData.products as Product[]).find(p => p.id === Number(id));
  
  if (!product) {
    return { title: 'Product Not Found | ElectroMart' };
  }
  
  return {
    title: `${product.title} | ElectroMart`,
    description: product.description,
  };
}

export default async function ProductDetailPage({ params }: { params: tParams }) {
  const { id } = await params;
  const product = (productsData.products as Product[]).find(p => p.id === Number(id));
  
  if (!product) {
    notFound();
  }

  // Combine thumbnail and images, filter out possible duplicates
  const allImages = Array.from(new Set([product.thumbnail, ...(product.images || [])])).filter(Boolean);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <AnimatedWrapper animation="fade-in" className="mb-6">
        <Link href="/products" className="text-gray-500 hover:text-blue-600 transition-colors inline-flex items-center gap-2 font-medium">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4">
            <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
          </svg>
          Back to products
        </Link>
      </AnimatedWrapper>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-0">
          
          <AnimatedWrapper animation="slide-up">
            <div className="p-8 h-full">
              <ImageGallery images={allImages} title={product.title} />
            </div>
          </AnimatedWrapper>
          
          <AnimatedWrapper animation="slide-up" delay={0.2} className="p-8 md:p-12 flex flex-col justify-center border-l border-gray-100">
            <div className="flex items-center gap-2 mb-4">
              <div className="flex text-yellow-400">
                {'★'.repeat(Math.round(product.rating))}
                {'☆'.repeat(5 - Math.round(product.rating))}
              </div>
              <span className="text-gray-500 font-medium">({product.rating.toFixed(2)} / 5.0)</span>
            </div>

            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2 leading-tight">
              {product.title}
            </h1>
            
            <p className="text-blue-600 font-semibold uppercase tracking-wider text-sm mb-6">
              {product.brand} • {product.category.replace('-', ' ')}
            </p>
            
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              {product.description}
            </p>
            
            <div className="mb-8 p-6 bg-gray-50 rounded-xl border border-gray-100 flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500 mb-1 font-medium tracking-wide uppercase">Price</p>
                <div className="flex flex-col">
                  <div className="text-4xl font-extrabold text-gray-900 tracking-tight">
                    ${product.price.toFixed(2)}
                  </div>
                  {product.discountPercentage > 0 && (
                     <div className="text-sm text-red-500 font-bold mt-1">-{product.discountPercentage.toFixed(0)}% OFF</div>
                  )}
                </div>
              </div>
              <div className="text-right">
                <div className={`inline-flex items-center gap-2 font-medium px-3 py-1.5 rounded-full text-sm ${product.stock > 0 ? 'text-green-600 bg-green-50' : 'text-red-600 bg-red-50'}`}>
                  <span className={`w-2 h-2 rounded-full ${product.stock > 0 ? 'bg-green-500 animate-pulse' : 'bg-red-500'}`}></span>
                  {product.stock > 0 ? `${product.stock} In Stock` : 'Out of Stock'}
                </div>
              </div>
            </div>
            
            <div className="mt-auto pt-6 border-t border-gray-100">
              <AddToCartButton product={product} />
              
              <div className="mt-6 flex items-center gap-6 text-sm text-gray-900 font-medium">
                <div className="flex items-center gap-2">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 text-gray-500">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 18.75a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h6m-9 0H3.375a1.125 1.125 0 01-1.125-1.125V14.25m17.25 4.5a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h1.125c.621 0 1.129-.504 1.09-1.124a17.902 17.902 0 00-3.213-9.193 2.056 2.056 0 00-1.58-.86H14.25M16.5 18.75h-2.25m0-11.177v-.958c0-.568-.422-1.048-.987-1.106a48.554 48.554 0 00-10.026 0 1.106 1.106 0 00-.987 1.106v7.635m12-6.677v6.677m0 4.5v-4.5m0 0h-12" />
                  </svg>
                  Free Shipping
                </div>
                <div className="flex items-center gap-2">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 text-gray-500">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 12c0-1.232-.046-2.453-.138-3.662a4.006 4.006 0 00-3.7-3.7 48.678 48.678 0 00-7.324 0 4.006 4.006 0 00-3.7 3.7c-.017.22-.032.441-.046.662M19.5 12l3-3m-3 3l-3-3m-12 3c0 1.232.046 2.453.138 3.662a4.006 4.006 0 003.7 3.7 48.656 48.656 0 007.324 0 4.006 4.006 0 003.7-3.7c.017-.22.032-.441.046-.662M4.5 12l3 3m-3-3l-3 3" />
                  </svg>
                  30-Day Returns
                </div>
              </div>
            </div>
          </AnimatedWrapper>
        </div>
      </div>
    </div>
  );
}
