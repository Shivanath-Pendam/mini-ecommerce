import React from 'react';
import { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'About Us | ElectroMart',
  description: 'Learn about ElectroMart, our mission, and our commitment to bringing you the best in tech.',
};

export default function AboutPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="text-center mb-16">
        <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 tracking-tight mb-6">
          Empowering your digital life
        </h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
          At ElectroMart, we believe that technology should be accessible, reliable, and cutting-edge. We meticulously source our products to ensure premium quality.
        </p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-20">
        <div className="relative rounded-2xl overflow-hidden h-80 bg-gray-100 shadow-lg border border-gray-200 flex items-center justify-center">
            {/* Abstract visual instead of image block to save resources */}
           <div className="absolute inset-0 bg-blue-600 opacity-10"></div>
           <svg className="w-32 h-32 text-blue-500 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" /></svg>
        </div>
        <div>
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Mission</h2>
          <p className="text-lg text-gray-600 mb-6 leading-relaxed">
            Founded in 2024, our mission is to eliminate the complexity of tech shopping. We curate only the best devices, ensuring our customers don't have to sift through endless inferior clones or overpriced gimmicks. 
          </p>
          <p className="text-lg text-gray-600 leading-relaxed">
            Every product in our catalog passes rigorous performance tests. Whether you need a workstation laptop, a flagship smartphone, or audiophile-grade headphones, we have you covered.
          </p>
        </div>
      </div>
      
      <div className="bg-gray-50 rounded-3xl p-8 sm:p-12 border border-gray-100 text-center mb-16">
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-8">Why Shop With Us?</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
          <div>
            <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-4 scale-110">
              <span className="font-extrabold text-2xl">1</span>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Curated Selection</h3>
            <p className="text-gray-600 text-sm">We only stock products we would personally use.</p>
          </div>
          <div>
            <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-4 scale-110">
              <span className="font-extrabold text-2xl">2</span>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Fast Logistics</h3>
            <p className="text-gray-600 text-sm">Free shipping and express delivery options available worldwide.</p>
          </div>
          <div>
            <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-4 scale-110">
              <span className="font-extrabold text-2xl">3</span>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Top Support</h3>
            <p className="text-gray-600 text-sm">Our expert technicians are always ready to answer your questions.</p>
          </div>
        </div>
      </div>
      
      <div className="text-center">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Ready to upgrade your gear?</h2>
        <Link href="/products">
          <button className="bg-blue-600 text-white font-medium text-lg px-8 py-4 rounded-xl hover:bg-blue-700 transition-colors shadow-lg hover:shadow-xl focus:ring-4 focus:ring-blue-500/30">
            Browse Our Catalog
          </button>
        </Link>
      </div>
    </div>
  );
}
