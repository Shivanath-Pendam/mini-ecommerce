import React from 'react';
import Link from 'next/link';
import { ProductCard } from '@/components/ProductCard';
import { AnimatedWrapper } from '@/components/AnimatedWrapper';
import { Product } from '@/types';

interface FeaturedProductsProps {
  products: Product[];
}

export const FeaturedProducts = ({ products }: FeaturedProductsProps) => {
  return (
    <AnimatedWrapper animation="fade-in" delay={0.1}>
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-3xl font-bold text-gray-900">Featured Products</h2>
          <Link href="/products" className="text-blue-600 font-medium hover:text-blue-800 flex items-center gap-1 group">
            View All
            <span className="group-hover:translate-x-1 transition-transform">→</span>
          </Link>
        </div>

        {products.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {products.map((product, i) => (
              <AnimatedWrapper key={product.id} animation="slide-up" delay={i * 0.1}>
                <ProductCard product={product} />
              </AnimatedWrapper>
            ))}
          </div>
        ) : (
          <div className="text-center py-12 text-gray-500 bg-gray-50 rounded-xl">
            Products are currently being loaded...
          </div>
        )}
      </section>
    </AnimatedWrapper>
  );
};

export default FeaturedProducts;
