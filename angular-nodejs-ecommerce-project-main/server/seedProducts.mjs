import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();

import Product from './models/Product.mjs';

const seedProducts = async () => {
  try {
    await mongoose.connect(process.env.DATABASE_URL || 'mongodb://localhost:27017/ecommerce');
    console.log('Connected to MongoDB');

    const existingCount = await Product.countDocuments();
    console.log(`Existing products: ${existingCount}`);

    const products = [
      {
        name: 'Luxury King Bed Pro',
        price: 1299.99,
        desc: 'Premium king-size bed with upholstered headboard and modern design.',
        stock: 12,
        images: ['/assets/images/bedroom.png'],
        brand: 'APEX',
        category: 'Bedroom',
        size: ['L', 'XL'],
        colors: ['Charcoal', 'Cream', 'Navy'],
      },
      {
        name: 'Modern Sectional Sofa Large',
        price: 1899.99,
        desc: 'Spacious L-shaped sectional sofa perfect for family gatherings.',
        stock: 8,
        images: ['/assets/images/product-bigsofa.png'],
        brand: 'Call of SOFA',
        category: 'Sofa',
        size: ['L', 'XL'],
        colors: ['Light Gray', 'Beige', 'Dark Gray'],
      },
      {
        name: 'Ergonomic Executive Chair Pro',
        price: 449.99,
        desc: 'High-back ergonomic chair with adjustable lumbar support.',
        stock: 20,
        images: ['/assets/images/product-chair.png'],
        brand: 'APEX',
        category: 'Office',
        size: ['M', 'L'],
        colors: ['Black', 'Brown'],
      },
      {
        name: 'Standing Desk Electric',
        price: 699.99,
        desc: 'Electric height-adjustable standing desk for modern workspace.',
        stock: 15,
        images: ['/assets/images/product-table.png'],
        brand: 'Call of SOFA',
        category: 'Office',
        size: ['M', 'L', 'XL'],
        colors: ['White', 'Walnut', 'Oak'],
      },
      {
        name: 'Outdoor Patio Set 4PC',
        price: 2499.99,
        desc: '4-piece wicker outdoor furniture set with cushions.',
        stock: 6,
        images: ['/assets/images/outdoors.png'],
        brand: 'Fornighte',
        category: 'Outdoor',
        size: ['L'],
        colors: ['Natural', 'Gray', 'Brown'],
      },
      {
        name: 'Memory Foam Mattress Queen',
        price: 799.99,
        desc: 'Queen-size memory foam mattress with cooling gel technology.',
        stock: 18,
        images: ['/assets/images/matrass.png'],
        brand: 'Puff B&G',
        category: 'Bedroom',
        size: ['M', 'L', 'XL'],
        colors: ['White', 'Blue'],
      },
      {
        name: 'Classic Dining Table Wood',
        price: 899.99,
        desc: 'Solid wood dining table seats 6-8 people.',
        stock: 10,
        images: ['/assets/images/product-table.png'],
        brand: 'APEX',
        category: 'Kitchen',
        size: ['L', 'XL'],
        colors: ['Oak', 'Mahogany', 'Walnut'],
      },
      {
        name: 'Velvet Accent Chair Gold',
        price: 349.99,
        desc: 'Elegant velvet accent chair with gold metal legs.',
        stock: 25,
        images: ['/assets/images/product-chair.png'],
        brand: 'Puff B&G',
        category: 'Living room',
        size: ['S', 'M'],
        colors: ['Emerald', 'Rose Gold', 'Navy'],
      },
      {
        name: 'Bookshelf Unit 5-Tier',
        price: 299.99,
        desc: '5-tier open bookshelf with industrial design.',
        stock: 22,
        images: ['/assets/images/product-1.jpeg'],
        brand: 'Call of SOFA',
        category: 'Office',
        size: ['M', 'L'],
        colors: ['Black', 'White', 'Oak'],
      },
      {
        name: 'Kids Bed Frame Storage',
        price: 449.99,
        desc: 'Fun and sturdy kids bed with built-in storage.',
        stock: 16,
        images: ['/assets/images/bedroom.png'],
        brand: 'Fornighte',
        category: 'Bedroom',
        size: ['S', 'M'],
        colors: ['Blue', 'Pink', 'White'],
      },
      {
        name: 'Console Table Modern',
        price: 249.99,
        desc: 'Modern console table for entryway or living room.',
        stock: 30,
        images: ['/assets/images/product-14.jpeg'],
        brand: 'APEX',
        category: 'Living room',
        size: ['S', 'M'],
        colors: ['Gold', 'Black', 'White'],
      },
      {
        name: 'Garden Bench Outdoor',
        price: 399.99,
        desc: 'Weather-resistant outdoor wooden bench with backrest.',
        stock: 14,
        images: ['/assets/images/outdoors.png'],
        brand: 'Fornighte',
        category: 'Outdoor',
        size: ['M', 'L'],
        colors: ['Natural Wood', 'Gray', 'White'],
      },
      {
        name: 'Office Storage Cabinet Lock',
        price: 349.99,
        desc: 'Mobile filing cabinet with lock and drawer.',
        stock: 18,
        images: ['/assets/images/product-21.jpeg'],
        brand: 'Call of SOFA',
        category: 'Office',
        size: ['M', 'L'],
        colors: ['Gray', 'White', 'Black'],
      },
      {
        name: 'Bedside Nightstand Drawer',
        price: 149.99,
        desc: 'Modern nightstand with drawer and open shelf.',
        stock: 35,
        images: ['/assets/images/product-11.jpeg'],
        brand: 'Puff B&G',
        category: 'Bedroom',
        size: ['S', 'M'],
        colors: ['White', 'Black', 'Oak'],
      },
      {
        name: 'TV Stand Unit Entertainment',
        price: 549.99,
        desc: 'Entertainment center with storage for up to 65" TV.',
        stock: 12,
        images: ['/assets/images/living-room.png'],
        brand: 'APEX',
        category: 'Living room',
        size: ['L', 'XL'],
        colors: ['White', 'Black', 'Walnut'],
      }
    ];

    await Product.insertMany(products);

    console.log(`Successfully added ${products.length} new products!`);
    console.log('Total products now:', await Product.countDocuments());
    
    products.forEach((p, index) => {
      console.log(`${index + 1}. ${p.name} - $${p.price} - ${p.category} - ${p.images[0]}`);
    });

    await mongoose.disconnect();
    console.log('Disconnected from MongoDB');
    process.exit(0);
  } catch (error) {
    console.error('Error:', error.message);
    process.exit(1);
  }
};

seedProducts();