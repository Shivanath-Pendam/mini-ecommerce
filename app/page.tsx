import React from 'react';
import Link from 'next/link';
import dynamic from 'next/dynamic';
import { Button } from '@/components/Button';

const DynamicFeaturedProducts = dynamic(() => import('@/components/FeaturedProducts'));
import { AnimatedWrapper } from '@/components/AnimatedWrapper';
import { Product } from '@/types';

// Load directly from JSON statically
import localData from '@/data/products.json';

async function getFeaturedProducts() {
  try {
    const allProducts = localData.products as Product[];
    const targetCategories = ['smartphones', 'laptops', 'tablets', 'mobile-accessories'];
    const featured: Product[] = [];
    
    const groupedProducts = allProducts.reduce((acc, product) => {
      if (!acc[product.category]) acc[product.category] = [];
      acc[product.category].push(product);
      return acc;
    }, {} as Record<string, Product[]>);

    targetCategories.forEach(category => {
      if (groupedProducts[category] && groupedProducts[category].length > 0) {
        featured.push(groupedProducts[category][0]);
      }
    });

    return featured;
  } catch (error) {
    console.error("Failed to load featured products", error);
    return [];
  }
}

export default async function Home() {
  const featuredProducts = await getFeaturedProducts();

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-blue-900 to-indigo-800 text-white py-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-12">
          <AnimatedWrapper animation="slide-up" className="flex-1 text-center md:text-left z-10">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight mb-6">
              Next-Gen Tech, <br className="hidden md:block" />
              <span className="text-blue-400">Delivered Today.</span>
            </h1>
            <p className="text-lg sm:text-xl text-blue-100 max-w-2xl mb-8 mx-auto md:mx-0">
              Discover our premium selection of laptops, smartwatches, and audio gear engineered for the future. Upgrade your life with our exclusive deals.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
              <Link href="/products">
                <Button size="lg" className="w-full sm:w-auto text-blue-900 hover:bg-gray-100 hover:text-blue-900">
                  Shop Now
                </Button>
              </Link>
              <Link href="/products?category=laptops">
                <Button size="lg" variant="ghost" className="w-full sm:w-auto text-white border border-white hover:bg-white/10">
                  View Laptops
                </Button>
              </Link>
            </div>
          </AnimatedWrapper>
          <AnimatedWrapper animation="fade-in" delay={0.2} className="flex-1 relative hidden md:block h-[400px] w-full z-10">
            <div className="absolute inset-0 bg-gradient-to-tr from-blue-500/20 to-purple-500/20 rounded-3xl backdrop-blur-sm border border-white/10 flex items-center justify-center p-8 shadow-2xl">
              <div className="grid grid-cols-2 gap-4 w-full h-full">
                <div className="bg-white/5 rounded-2xl animate-pulse"></div>
                <div className="bg-white/10 rounded-2xl"></div>
                <div className="bg-white/10 rounded-2xl"></div>
                <div className="bg-white/5 rounded-2xl animate-pulse" style={{ animationDelay: '500ms' }}></div>
              </div>
            </div>
          </AnimatedWrapper>
        </div>
      </section>

      {/* Featured Products */}
      <DynamicFeaturedProducts products={featuredProducts} />

      {/* Features Banner */}
      <AnimatedWrapper animation="slide-up" delay={0.3}>
        <section className="bg-gray-100 py-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-2xl text-center shadow-sm">
              <div className="w-14 h-14 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-7 h-7">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 18.75a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h6m-9 0H3.375a1.125 1.125 0 01-1.125-1.125V14.25m17.25 4.5a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h1.125c.621 0 1.129-.504 1.09-1.124a17.902 17.902 0 00-3.213-9.193 2.056 2.056 0 00-1.58-.86H14.25M16.5 18.75h-2.25m0-11.177v-.958c0-.568-.422-1.048-.987-1.106a48.554 48.554 0 00-10.026 0 1.106 1.106 0 00-.987 1.106v7.635m12-6.677v6.677m0 4.5v-4.5m0 0h-12" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Free Shipping</h3>
              <p className="text-gray-600">On all orders over $150. Delivering worldwide.</p>
            </div>
            <div className="bg-white p-8 rounded-2xl text-center shadow-sm">
              <div className="w-14 h-14 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-7 h-7">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12c0 1.268-.63 2.39-1.593 3.068a3.745 3.745 0 01-1.043 3.296 3.745 3.745 0 01-3.296 1.043A3.745 3.745 0 0112 21c-1.268 0-2.39-.63-3.068-1.593a3.746 3.746 0 01-3.296-1.043 3.745 3.745 0 01-1.043-3.296A3.745 3.745 0 013 12c0-1.268.63-2.39 1.593-3.068a3.745 3.745 0 011.043-3.296 3.746 3.746 0 013.296-1.043A3.746 3.746 0 0112 3c1.268 0 2.39.63 3.068 1.593a3.746 3.746 0 013.296 1.043 3.746 3.746 0 011.043 3.296A3.745 3.745 0 0121 12z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Quality Guarantee</h3>
              <p className="text-gray-600">30-day money-back guarantee on all our products.</p>
            </div>
            <div className="bg-white p-8 rounded-2xl text-center shadow-sm">
              <div className="w-14 h-14 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-7 h-7">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M14.25 9.75v-4.5m0 4.5h4.5m-4.5 0l6-6m-3 18c-8.284 0-15-6.716-15-15V4.5A2.25 2.25 0 014.5 2.25h1.372c.516 0 .966.351 1.091.852l1.106 4.423c.11.44-.055.902-.417 1.173l-1.293.97a1.062 1.062 0 00-.38 1.21 12.035 12.035 0 007.143 7.143c.441.162.928-.004 1.21-.38l.97-1.293a1.125 1.125 0 011.173-.417l4.423 1.106c.5.125.852.575.852 1.091V19.5a2.25 2.25 0 01-2.25 2.25h-2.25z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">24/7 Support</h3>
              <p className="text-gray-600">Our customer team is here to help you around the clock.</p>
            </div>
          </div>
        </section>
      </AnimatedWrapper>
    </div>
  );
}
