import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { CartProvider } from '@/context/CartContext';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'ElectroMart | Premium Electronics Showcase',
  description: 'Your one-stop destination for premium electronics. Shop laptops, phones, headphones, and smartwatches.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${inter.className} flex flex-col min-h-screen bg-gray-50`}>
        <CartProvider>
          <Navbar />
          <main className="flex-grow bg-foreground">
            {children}
          </main>
          <Footer />
        </CartProvider>
      </body>
    </html>
  );
}
