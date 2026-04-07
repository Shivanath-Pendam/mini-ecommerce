import fs from 'fs';
import path from 'path';

const categories = ['laptops', 'phones', 'headphones', 'smartwatches'];

const generateProducts = () => {
  const products = [];
  let idCounter = 1;

  for (const category of categories) {
    for (let i = 1; i <= 50; i++) {
        // Unique predictable seed for random images per product so hydration matches
      const seed = idCounter + 1000;
      
      const priceBase = 
        category === 'laptops' ? 800 :
        category === 'phones' ? 500 :
        category === 'smartwatches' ? 200 : 100;
        
      const price = priceBase + Math.floor(Math.random() * 500) + 0.99;
      const rating = (Math.random() * 2 + 3).toFixed(1); // 3.0 to 5.0

      products.push({
        id: idCounter.toString(),
        title: `${category.charAt(0).toUpperCase() + category.slice(1, -1)} Model XR-${i}`,
        description: `Premium quality ${category.slice(0, -1)} with advanced features, durable build, and excellent performance. Perfect for everyday use and power users alike.`,
        price: parseFloat(price.toFixed(2)),
        category: category,
        image: `https://picsum.photos/seed/${category}${seed}/800/600`,
        rating: parseFloat(rating)
      });
      
      idCounter++;
    }
  }

  return products;
};

const main = () => {
  const products = generateProducts();
  const dirPath = path.resolve(process.cwd(), 'data');
  const filePath = path.join(dirPath, 'products.json');

  if (!fs.existsSync(dirPath)) {
    fs.mkdirSync(dirPath, { recursive: true });
  }

  fs.writeFileSync(filePath, JSON.stringify(products, null, 2));
  console.log(`Successfully generated ${products.length} products to data/products.json`);
};

main();
