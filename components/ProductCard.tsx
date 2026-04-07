"use client";
import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Product } from '@/types';
import { useCart } from '@/context/CartContext';
import { Button } from './Button';

import { HoverCardWrapper } from './AnimatedWrapper';

interface ProductCardProps {
  product: Product;
}

export const ProductCard = ({ product }: ProductCardProps) => {
  const { cart, addToCart } = useCart();
  const isInCart = cart.some(item => item.id === product.id);

  return (
    <HoverCardWrapper className="group bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden flex flex-col h-full">
      <Link href={`/products/${product.id}`} className="block relative h-64 overflow-hidden bg-white p-4 items-center justify-center flex">
        <Image
          src={product.thumbnail}
          alt={product.title}
          fill
          loading="lazy"
          className="object-cover group-hover:scale-105 transition-transform duration-500"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        <div className="absolute top-2 right-2 bg-white/90 backdrop-blur px-2 py-1 flex items-center gap-1 rounded-full text-xs font-semibold shadow-sm text-black">
          <span className="text-yellow-500">★</span> {product.rating}
        </div>
      </Link>

      <div className="p-5 flex flex-col flex-grow">
        <div className="mb-2">
          <span className="text-xs font-medium text-blue-600 uppercase tracking-wider bg-blue-50 px-2 py-1 rounded-md">
            {product.category}
          </span>
        </div>

        <Link href={`/products/${product.id}`} className="hover:text-blue-600 transition-colors">
          <h3 className="font-semibold text-lg text-gray-900 line-clamp-1 mb-1" title={product.title}>
            {product.title}
          </h3>
        </Link>

        <p className="text-sm text-gray-500 line-clamp-2 mb-4 flex-grow">
          {product.description}
        </p>

        <div className="flex items-center justify-between mt-auto pt-4">
          <div className="flex flex-col">
            <span className="text-xl font-bold text-gray-900">
              ${product.price.toFixed(2)}
            </span>
            {product.discountPercentage > 0 && (
              <span className="text-xs text-red-500 font-medium">-{product.discountPercentage.toFixed(0)}% OFF</span>
            )}
          </div>

          <Button
            variant="primary"
            size="sm"
            onClick={() => !isInCart && addToCart(product)}
            disabled={isInCart}
            className={`transition-colors min-w-[140px] ${isInCart ? '!bg-gray-400 !text-white !cursor-not-allowed border-none' : ''}`}
            aria-label={isInCart ? 'Already in Cart' : `Add ${product.title} to cart`}
          >
            {isInCart ? 'Already in Cart' : 'Add to Cart'}
          </Button>
        </div>
      </div>
    </HoverCardWrapper>
  );
};
