"use client";
import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/Button';
import Link from 'next/link';
import { validateEmail, validatePassword } from '@/utils/validation';

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [error, setError] = useState('');
  const [emailTouched, setEmailTouched] = useState(false);
  const [passwordTouched, setPasswordTouched] = useState(false);

  const isEmailValid = validateEmail(email);
  const isPasswordValid = validatePassword(password);
  const isFormValid = isEmailValid && isPasswordValid;

  useEffect(() => {
    // Check initial login state
    const user = localStorage.getItem('user_session');
    if (user) {
      setIsLoggedIn(true);
    }
  }, []);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setEmailTouched(true);
    setPasswordTouched(true);
    setError('');

    if (!isFormValid) {
      return;
    }

    // Mock authentication
    setTimeout(() => {
      localStorage.setItem('user_session', JSON.stringify({ email, token: 'mock-token-123' }));
      setIsLoggedIn(true);
      // Force router refresh and redirect home after slight delay
      setTimeout(() => {
        router.push('/');
        router.refresh();
      }, 500);
    }, 800);
  };

  const handleLogout = () => {
    localStorage.removeItem('user_session');
    setIsLoggedIn(false);
    setEmail('');
    setPassword('');
  };

  if (isLoggedIn) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center p-4">
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 w-full max-w-md text-center">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6 text-green-600">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-10 h-10">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">You're logged in!</h2>
          <p className="text-gray-600 mb-8">Welcome back to ElectroMart.</p>
          <div className="space-y-4">
            <Link href="/products">
              <Button fullWidth size="lg">Continue Shopping</Button>
            </Link>
            <Button fullWidth variant="ghost" onClick={handleLogout}>Log out</Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-[70vh] flex items-center justify-center p-4 py-12">
      <div className="w-full max-w-md">
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="bg-gray-50 border-b border-gray-100 px-8 py-6 text-center">
            <h1 className="text-2xl font-bold text-gray-900 text-center">Welcome Back</h1>
            <p className="text-gray-500 mt-2">Sign in to your account</p>
          </div>
          
          <div className="p-8">
            {error && (
              <div className="mb-6 bg-red-50 text-red-600 px-4 py-3 rounded-lg text-sm font-medium border border-red-100 flex items-center gap-2">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
                {error}
              </div>
            )}
            
            <form onSubmit={handleLogin} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className={`w-full px-4 py-3 bg-white text-gray-900 placeholder-gray-500 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-shadow ${emailTouched && !isEmailValid ? 'border-red-500' : 'border-gray-300'}`}
                  placeholder="name@example.com"
                  autoComplete="email"
                  onBlur={() => setEmailTouched(true)}
                />
                {emailTouched && !isEmailValid && (
                  <p className="mt-2 text-sm text-red-600">Invalid email address</p>
                )}
              </div>
              
              <div>
                <div className="flex justify-between items-center mb-2">
                  <label className="block text-sm font-medium text-gray-700">Password</label>
                  <a href="#" className="text-sm font-medium text-blue-700 hover:underline">Forgot password?</a>
                </div>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className={`w-full px-4 py-3 bg-white text-gray-900 placeholder-gray-500 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-shadow ${passwordTouched && !isPasswordValid ? 'border-red-500' : 'border-gray-300'}`}
                  placeholder="••••••••"
                  autoComplete="current-password"
                  onBlur={() => setPasswordTouched(true)}
                />
                {passwordTouched && !isPasswordValid && (
                  <p className="mt-2 text-sm text-red-600">Password must be at least 6 characters</p>
                )}
              </div>
              
              <Button type="submit" fullWidth size="lg" className="mt-4" disabled={!isFormValid}>
                Sign In
              </Button>
            </form>
            
            <div className="mt-8 relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-200"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-4 bg-white text-gray-500">Or continue as guest</span>
              </div>
            </div>
            
            <div className="mt-8">
              <Link href="/cart">
                <Button variant="secondary" fullWidth size="lg" className="border-gray-400">
                  Proceed to Guest Checkout
                </Button>
              </Link>
            </div>
            
            <div className="mt-8 text-center text-sm text-gray-900">
              Don't have an account? <a href="#" className="text-blue-700 font-bold hover:underline">Sign up</a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
