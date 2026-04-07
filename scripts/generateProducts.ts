import fs from 'fs';
import path from 'path';

// Since we run this via ts-node outside Next.js, we locally declare the type
interface Product {
  id: number;
  title: string;
  description: string;
  price: number;
  discountPercentage: number;
  rating: number;
  stock: number;
  brand: string;
  category: string;
  thumbnail: string;
  images: string[];
}

const CATEGORIES = [
  'smartphones',
  'laptops',
  'tablets',
  'mobile-accessories'
];

async function generateProducts() {
  console.log('Starting product generation...');
  const allProducts: Product[] = [];
  const uniqueIds = new Set<number>();

  for (const category of CATEGORIES) {
    try {
      console.log(`Fetching category: ${category}...`);
      const response = await fetch(`https://dummyjson.com/products/category/${category}`);
      
      if (!response.ok) {
        throw new Error(`Failed to fetch ${category}: ${response.statusText}`);
      }
      
      const data = await response.json();
      const products = data.products || [];
      
      for (const p of products) {
        // Prevent duplicates
        if (!uniqueIds.has(p.id)) {
          uniqueIds.add(p.id);
          
          const cleanProduct: Product = {
            id: p.id,
            title: p.title || 'Unknown Product',
            description: p.description || '',
            price: p.price || 0,
            discountPercentage: p.discountPercentage || 0,
            rating: p.rating || 0,
            stock: p.stock || 0,
            brand: p.brand || 'Generic',
            category: p.category || category,
            thumbnail: p.thumbnail || p.images?.[0] || 'https://picsum.photos/400',
            images: Array.isArray(p.images) && p.images.length > 0 
                      ? p.images 
                      : [p.thumbnail || 'https://picsum.photos/400'],
          };
          
          allProducts.push(cleanProduct);
        }
      }
    } catch (error) {
      console.error(`Error fetching category ${category}:`, error);
    }
  }

  // Sort alphabetically by title
  allProducts.sort((a, b) => a.title.localeCompare(b.title));

  const outputData = {
    products: allProducts
  };

  const dataDir = path.join(process.cwd(), 'data');
  if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true });
  }

  const filePath = path.join(dataDir, 'products.json');
  fs.writeFileSync(filePath, JSON.stringify(outputData, null, 2), 'utf-8');
  
  console.log(`Successfully generated products.json with ${allProducts.length} items!`);
}

generateProducts().catch(console.error);
