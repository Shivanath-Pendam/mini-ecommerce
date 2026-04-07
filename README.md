# ElectroMart - Mini Ecommerce

A production-quality mini product showcase website built using Next.js (App Router) with TypeScript and Tailwind CSS.

## 🚀 Features

- **Storefront & Product Catalog**: Browse 200 dynamically generated mock products across categories (Laptops, Phones, Headphones, Smartwatches).
- **Shopping Cart**: Client-side cart state management using React Context API persisted via `localStorage` (supports page refreshes).
- **Search & Filtering**: Live search by product name and filtered categorization.
- **Dynamic Routing**: SEO-friendly detail pages (`/products/[id]`).
- **Authentication Mock**: Client-side mock login handling using localStorage.
- **Responsive Design**: Designed Mobile-first leveraging Tailwind CSS.
- **SEO Best Practices**: Proper implementations of Next.js Metadata, semantic headings, and performance optimizations.

## 💻 Tech Stack

- Framework: **Next.js 16 (App Router)**
- Styling: **Tailwind CSS v4**
- Language: **TypeScript (Strict Mode)**
- Data: **Local JSON (Programmatically Generated)**

## 🛠️ Setup & Local Development

1. Ensure you have Node.js installed.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Generate the exact mock JSON dataset (200 records + external placeholder images):
   ```bash
   node scripts/generate-data.js
   ```
4. Start the development server:
   ```bash
   npm run dev
   ```
5. Open your browser and navigate to `http://localhost:3000`.

## 🤖 AI-Assisted Development Approach

This application was developed systematically using an autonomous Agentic AI approach involving Planning and Execution modes:

1. **Planning Mode**: A solid design requirement plan was set first. We identified the directory refactoring needs, components decoupling, and state management rules utilizing Context API specifically for caching data effectively against the localized API constraints.
2. **Data Generation**: Rather than hardcoding 200 items in JSON, we employed a small Node.js script generation tool which produces mock data simulating a larger standard project.
3. **Execution Pipeline**: Components were integrated iteratively from the atomic scale (`Button`, `ProductCard`) leading into layouts (`Navbar`, `Footer`) and then routed directly matching the Next.js standard conventions (using `page.tsx` within folders).
4. **Validating Types**: Strong interface typings like `Product` & `CartItem` were enforced across server components fetching data via standard `fs.readFile` and client contexts maintaining state sync logic natively avoiding typical 'any' pitfalls.
