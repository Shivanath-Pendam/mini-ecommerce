"use client";
import React, { useState } from 'react';
import { useCart } from '@/context/CartContext';
import { Button } from '@/components/Button';
import { Product } from '@/types';
import { motion, AnimatePresence } from 'framer-motion';

export const AddToCartButton = ({ product }: { product: Product }) => {
  const { cart, addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  // Requirement: Cart check logic
  const isInCart = cart.some(item => item.id === product.id);

  const handleAdd = () => {
    if (isInCart) return;
    
    addToCart(product, quantity);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div className="flex flex-col sm:flex-row gap-4">
      <div className={`flex items-center border-2 border-gray-200 rounded-lg overflow-hidden shrink-0 transition-opacity ${isInCart ? 'opacity-50 pointer-events-none' : ''}`}>
        <button
          onClick={() => setQuantity(Math.max(1, quantity - 1))}
          disabled={isInCart}
          className="px-4 py-3 bg-gray-50 hover:bg-gray-100 text-gray-900 transition-colors font-semibold"
          aria-label="Decrease quantity"
        >
          -
        </button>
        <span className="w-12 text-center font-bold text-gray-900 border-x-2 border-gray-200 py-3 block bg-white">
          {quantity}
        </span>
        <button
          onClick={() => setQuantity(quantity + 1)}
          disabled={isInCart}
          className="px-4 py-3 bg-gray-50 hover:bg-gray-100 text-gray-900 transition-colors font-semibold"
          aria-label="Increase quantity"
        >
          +
        </button>
      </div>
      
      <motion.div
        whileHover={!isInCart ? { scale: 1.02 } : {}}
        whileTap={!isInCart ? { scale: 0.98 } : {}}
        className="flex-1"
      >
        <Button 
          variant="primary" 
          size="lg" 
          disabled={isInCart}
          className={`w-full text-lg font-semibold relative overflow-hidden transition-all duration-300 ${
            isInCart ? '!bg-gray-400 !cursor-not-allowed border-none' : ''
          }`}
          onClick={handleAdd}
        >
          <AnimatePresence mode="wait">
            {added ? (
              <motion.div 
                key="added"
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -20, opacity: 0 }}
                className="flex items-center justify-center gap-2 absolute inset-0 bg-green-500"
              >
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-6 h-6">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                </svg>
                Added to Cart
              </motion.div>
            ) : (
              <motion.span 
                key="default"
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -20, opacity: 0 }}
                className="flex items-center justify-center gap-2"
              >
                {!isInCart && (
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 00-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 00-16.536-1.84M7.5 14.25L5.106 5.272M6 20.25a.75.75 0 11-1.5 0 .75.75 0 011.5 0zm12.75 0a.75.75 0 11-1.5 0 .75.75 0 011.5 0z" />
                  </svg>
                )}
                {isInCart ? 'Already in Cart' : 'Add to Cart'}
              </motion.span>
            )}
          </AnimatePresence>
        </Button>
      </motion.div>
    </div>
  );
};
