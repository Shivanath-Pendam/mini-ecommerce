"use client";
import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { CartItem as CartItemType } from '@/types';
import { useCart } from '@/context/CartContext';

interface CartItemProps {
  item: CartItemType;
}

export const CartItem = ({ item }: CartItemProps) => {
  const { updateQuantity, removeFromCart } = useCart();

  return (
    <div className="flex flex-col sm:flex-row gap-4 border-b border-gray-100 py-4 last:border-0 hover:bg-gray-50/50 transition-colors px-2 rounded-lg">
      <Link href={`/products/${item.id}`} className="shrink-0 relative w-24 h-24 sm:w-28 sm:h-28 rounded-lg overflow-hidden border border-gray-100 bg-white">
        <Image
          src={item.thumbnail}
          alt={item.title}
          fill
          className="object-cover"
        />
      </Link>
      
      <div className="flex-1 flex flex-col justify-center">
        <Link href={`/products/${item.id}`} className="hover:text-blue-600">
          <h4 className="font-medium text-gray-900 line-clamp-2">{item.title}</h4>
        </Link>
        <div className="text-sm text-gray-500 capitalize mt-1">{item.category}</div>
        <div className="font-bold text-gray-900 mt-2">${item.price.toFixed(2)}</div>
      </div>
      
      <div className="flex sm:flex-col items-center justify-between sm:justify-center gap-4 sm:ml-4">
        <div className="flex items-center border border-gray-200 rounded-lg overflow-hidden bg-white">
          <button
            onClick={() => updateQuantity(item.id, item.quantity - 1)}
            disabled={item.quantity <= 1}
            className="px-3 py-1 bg-gray-50 hover:bg-gray-100 disabled:opacity-50 transition-colors text-gray-600"
            aria-label="Decrease quantity"
          >
            -
          </button>
          <span className="w-10 text-center font-medium text-sm">{item.quantity}</span>
          <button
            onClick={() => updateQuantity(item.id, item.quantity + 1)}
            className="px-3 py-1 bg-gray-50 hover:bg-gray-100 transition-colors text-gray-600"
            aria-label="Increase quantity"
          >
            +
          </button>
        </div>
        
        <button
          onClick={() => removeFromCart(item.id)}
          className="text-sm text-red-500 hover:text-red-700 underline-offset-2 hover:underline transition-all"
        >
          Remove
        </button>
      </div>
    </div>
  );
};
