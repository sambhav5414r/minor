import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();

import Product from './models/Product.mjs';

const additionalProducts = [
  // Bedroom - 15 products
  { name: 'Classic Wooden Bed Frame', price: 799.99, desc: 'Traditional wooden bed frame with elegant design.', stock: 15, images: ['/assets/images/bedroom.png'], brand: 'WoodCraft', category: 'Bedroom', size: ['M', 'L', 'XL'], colors: ['Oak', 'Walnut', 'Mahogany'] },
  { name: 'Modern Platform Bed', price: 599.99, desc: 'Low-profile platform bed with minimalist style.', stock: 20, images: ['/assets/images/bed.svg'], brand: 'ModernHome', category: 'Bedroom', size: ['M', 'L'], colors: ['White', 'Black', 'Gray'] },
  { name: 'Upholstered Headboard King', price: 349.99, desc: 'Soft padded headboard for king beds.', stock: 25, images: ['/assets/images/bedroom.png'], brand: 'CozyRest', category: 'Bedroom', size: ['L', 'XL'], colors: ['Beige', 'Gray', 'Navy'] },
  { name: 'Storage Bed with Drawers', price: 899.99, desc: 'Bed frame with built-in storage drawers.', stock: 12, images: ['/assets/images/bed.svg'], brand: 'SpaceSaver', category: 'Bedroom', size: ['M', 'L', 'XL'], colors: ['White', 'Oak', 'Gray'] },
  { name: 'Metal Bed Frame Single', price: 199.99, desc: 'Durable metal frame for single beds.', stock: 30, images: ['/assets/images/bedroom.png'], brand: 'MetalCraft', category: 'Bedroom', size: ['S', 'M'], colors: ['Black', 'White', 'Bronze'] },
  { name: 'Canopy Bed Frame Queen', price: 1299.99, desc: 'Elegant canopy bed with romantic design.', stock: 8, images: ['/assets/images/bed.svg'], brand: 'RoyalHome', category: 'Bedroom', size: ['M', 'L'], colors: ['White', 'Ivory'] },
  { name: 'Bunk Bed for Kids', price: 449.99, desc: 'Safe and sturdy bunk bed for children.', stock: 18, images: ['/assets/images/bedroom.png'], brand: 'KidsSpace', category: 'Bedroom', size: ['S', 'M'], colors: ['Blue', 'Pink', 'Natural'] },
  { name: 'Futon Sofa Bed', price: 549.99, desc: 'Convertible sofa bed for small spaces.', stock: 22, images: ['/assets/images/product-sofa.png'], brand: 'FlexLiving', category: 'Bedroom', size: ['M', 'L'], colors: ['Gray', 'Beige', 'Brown'] },
  { name: 'Panel Bed with LED', price: 999.99, desc: 'Modern bed with built-in LED lighting.', stock: 10, images: ['/assets/images/bed.svg'], brand: 'TechSleep', category: 'Bedroom', size: ['M', 'L', 'XL'], colors: ['Black', 'White'] },
  { name: 'Sleigh Bed Classic', price: 1199.99, desc: 'Traditional sleigh bed with curved design.', stock: 6, images: ['/assets/images/bedroom.png'], brand: 'ClassicHome', category: 'Bedroom', size: ['L', 'XL'], colors: ['Dark Brown', 'Cherry'] },
  { name: 'Loft Bed with Desk', price: 749.99, desc: 'Space-saving loft bed with study area.', stock: 14, images: ['/assets/images/bed.svg'], brand: 'StudyNest', category: 'Bedroom', size: ['M', 'L'], colors: ['White', 'Natural'] },
  { name: 'Trundle Bed Double', price: 649.99, desc: 'Bed with pull-out trundle for extra guests.', stock: 16, images: ['/assets/images/bedroom.png'], brand: 'GuestReady', category: 'Bedroom', size: ['M', 'L'], colors: ['White', 'Gray'] },
  { name: 'Storage Ottoman Bed', price: 799.99, desc: 'Multi-functional bed with ottoman storage.', stock: 11, images: ['/assets/images/bed.svg'], brand: 'MultiHome', category: 'Bedroom', size: ['M', 'L'], colors: ['Gray', 'Beige', 'Navy'] },
  { name: 'Floating Bed Frame', price: 899.99, desc: 'Modern floating bed with hidden support.', stock: 9, images: ['/assets/images/bedroom.png'], brand: 'FloatDesign', category: 'Bedroom', size: ['M', 'L', 'XL'], colors: ['White', 'Black'] },
  { name: 'Rustic Farmhouse Bed', price: 699.99, desc: 'Farmhouse style bed with rustic charm.', stock: 13, images: ['/assets/images/bed.svg'], brand: 'RusticHome', category: 'Bedroom', size: ['M', 'L'], colors: ['Natural', 'White', 'Gray'] },

  // Mattress - 10 products
  { name: 'Spring Mattress Queen', price: 499.99, desc: 'Innerspring mattress with bounce and support.', stock: 20, images: ['/assets/images/matrass.png'], brand: 'SleepWell', category: 'Matrass', size: ['M', 'L'], colors: ['White', 'Blue'] },
  { name: 'Latex Mattress King', price: 899.99, desc: 'Natural latex for eco-friendly sleep.', stock: 12, images: ['/assets/images/product-matrass.png'], brand: 'EcoSleep', category: 'Matrass', size: ['L', 'XL'], colors: ['Natural', 'White'] },
  { name: 'Hybrid Mattress Full', price: 699.99, desc: 'Combination of foam and springs.', stock: 15, images: ['/assets/images/matrass.png'], brand: 'HybridRest', category: 'Matrass', size: ['M', 'L'], colors: ['Gray', 'White'] },
  { name: 'Pillow Top Mattress', price: 799.99, desc: 'Extra cushioned pillow top surface.', stock: 18, images: ['/assets/images/product-matrass.png'], brand: 'CloudSleep', category: 'Matrass', size: ['M', 'L', 'XL'], colors: ['White', 'Beige'] },
  { name: 'Firm Mattress Orthopedic', price: 649.99, desc: 'Orthopedic support for back pain relief.', stock: 14, images: ['/assets/images/matrass.png'], brand: 'OrthoSupport', category: 'Matrass', size: ['M', 'L'], colors: ['White', 'Gray'] },
  { name: 'Memory Foam Mattress Twin', price: 299.99, desc: 'Affordable memory foam for growing kids.', stock: 25, images: ['/assets/images/product-matrass.png'], brand: 'DreamEase', category: 'Matrass', size: ['S', 'M'], colors: ['Blue', 'White'] },
  { name: 'Cooling Gel Mattress', price: 849.99, desc: 'Gel-infused foam for cooler sleep.', stock: 16, images: ['/assets/images/matrass.png'], brand: 'CoolRest', category: 'Matrass', size: ['M', 'L', 'XL'], colors: ['Blue', 'White'] },
  { name: 'Adjustable Firmness Mattress', price: 999.99, desc: 'Customizable firmness levels.', stock: 10, images: ['/assets/images/product-matrass.png'], brand: 'FlexSleep', category: 'Matrass', size: ['M', 'L'], colors: ['White', 'Gray'] },
  { name: 'Organic Mattress Queen', price: 1099.99, desc: '100% organic cotton and wool.', stock: 8, images: ['/assets/images/matrass.png'], brand: 'PureNature', category: 'Matrass', size: ['M', 'L'], colors: ['Natural', 'Cream'] },
  { name: 'RV Mattress Compact', price: 399.99, desc: 'Short mattress for RV and campers.', stock: 20, images: ['/assets/images/product-matrass.png'], brand: 'TravelSleep', category: 'Matrass', size: ['S', 'M'], colors: ['Gray', 'Beige'] },

  // Lighting - 10 products
  { name: 'LED Ceiling Light Modern', price: 149.99, desc: 'Sleek LED ceiling light with dimmer.', stock: 30, images: ['/assets/images/product-5.jpeg'], brand: 'LightPro', category: 'Lighting', size: ['M', 'L'], colors: ['White', 'Silver'] },
  { name: 'Table Lamp Adjustable', price: 79.99, desc: 'Adjustable arm desk lamp.', stock: 45, images: ['/assets/images/product-8.jpeg'], brand: 'DeskLight', category: 'Lighting', size: ['S', 'M'], colors: ['Black', 'White', 'Gold'] },
  { name: 'Floor Lamp Arc Large', price: 199.99, desc: 'Contemporary arc floor lamp.', stock: 18, images: ['/assets/images/product-5.jpeg'], brand: 'ArcDesign', category: 'Lighting', size: ['L', 'XL'], colors: ['Black', 'Brass', 'Chrome'] },
  { name: 'Pendant Light Cluster', price: 249.99, desc: 'Modern pendant cluster with 3 lights.', stock: 15, images: ['/assets/images/product-8.jpeg'], brand: 'PendantPro', category: 'Lighting', size: ['M'], colors: ['Black', 'Gold', 'Copper'] },
  { name: 'Wall Sconce Bedroom', price: 89.99, desc: 'Bedside wall-mounted reading light.', stock: 35, images: ['/assets/images/product-5.jpeg'], brand: 'WallGlow', category: 'Lighting', size: ['S', 'M'], colors: ['Chrome', 'Bronze', 'White'] },
  { name: 'Smart Bulb Starter Kit', price: 59.99, desc: '4-pack smart LED bulbs with app control.', stock: 50, images: ['/assets/images/product-8.jpeg'], brand: 'SmartGlow', category: 'Lighting', size: ['S'], colors: ['White'] },
  { name: 'Crystal Chandelier', price: 499.99, desc: 'Elegant crystal chandelier for dining.', stock: 8, images: ['/assets/images/product-5.jpeg'], brand: 'CrystalLux', category: 'Lighting', size: ['L', 'XL'], colors: ['Clear', 'Gold'] },
  { name: 'Tripod Floor Lamp', price: 129.99, desc: 'Industrial style tripod floor lamp.', stock: 22, images: ['/assets/images/product-8.jpeg'], brand: 'TripodLight', category: 'Lighting', size: ['M', 'L'], colors: ['Black', 'Wood', 'White'] },
  { name: 'Night Light Sensor', price: 29.99, desc: 'Auto sensor night light for hallways.', stock: 60, images: ['/assets/images/product-5.jpeg'], brand: 'NightGlow', category: 'Lighting', size: ['S'], colors: ['White', 'Blue', 'Pink'] },
  { name: 'Track Lighting Kit', price: 179.99, desc: '4-light adjustable track lighting.', stock: 20, images: ['/assets/images/product-8.jpeg'], brand: 'TrackPro', category: 'Lighting', size: ['M', 'L'], colors: ['Black', 'White', 'Silver'] },

  // Outdoor - 10 products
  { name: 'Patio Dining Set 6PC', price: 899.99, desc: 'Weather-resistant dining set for 6.', stock: 10, images: ['/assets/images/outdoors.png'], brand: 'PatioLux', category: 'Outdoor', size: ['L', 'XL'], colors: ['Brown', 'Gray', 'Black'] },
  { name: 'Sun Lounger Adjustable', price: 299.99, desc: 'Reclining sun lounger with cushion.', stock: 25, images: ['/assets/images/outdoor.svg'], brand: 'SunRest', category: 'Outdoor', size: ['M', 'L'], colors: ['White', 'Gray', 'Blue Stripe'] },
  { name: 'Garden Swing Chair', price: 349.99, desc: 'Hanging rattan swing chair.', stock: 15, images: ['/assets/images/outdoors.png'], brand: 'GardenNest', category: 'Outdoor', size: ['M', 'L'], colors: ['Brown', 'Gray', 'Black'] },
  { name: 'BBQ Grill Station', price: 799.99, desc: 'Complete outdoor BBQ cooking station.', stock: 8, images: ['/assets/images/outdoor.svg'], brand: 'GrillMaster', category: 'Outdoor', size: ['L', 'XL'], colors: ['Black', 'Stainless'] },
  { name: 'Fire Pit Table Round', price: 449.99, desc: 'Propane fire pit table for patios.', stock: 12, images: ['/assets/images/outdoors.png'], brand: 'FireGlow', category: 'Outdoor', size: ['M', 'L'], colors: ['Black', 'Bronze', 'Gray'] },
  { name: 'Umbrella Cantilever Large', price: 249.99, desc: 'Offset patio umbrella 10ft.', stock: 20, images: ['/assets/images/outdoor.svg'], brand: 'ShadePro', category: 'Outdoor', size: ['L', 'XL'], colors: ['Cream', 'Navy', 'Forest Green'] },
  { name: 'Planter Box Set', price: 129.99, desc: 'Set of 3 wooden planter boxes.', stock: 30, images: ['/assets/images/outdoors.png'], brand: 'GreenGrow', category: 'Outdoor', size: ['M', 'L'], colors: ['Natural Wood', 'Painted'] },
  { name: 'Outdoor Sectional Sofa', price: 1499.99, desc: 'All-weather wicker sectional.', stock: 6, images: ['/assets/images/outdoor.svg'], brand: 'WeatherFlex', category: 'Outdoor', size: ['XL'], colors: ['Gray', 'Beige', 'Brown'] },
  { name: 'String Lights Outdoor', price: 49.99, desc: '50ft LED string lights for ambiance.', stock: 55, images: ['/assets/images/outdoors.png'], brand: 'AmbianceGlow', category: 'Outdoor', size: ['S', 'M'], colors: ['Warm White', 'Color'] },
  { name: 'Storage Bench Deck', price: 199.99, desc: 'Storage bench for outdoor cushions.', stock: 18, images: ['/assets/images/outdoor.svg'], brand: 'DeckStorage', category: 'Outdoor', size: ['M', 'L'], colors: ['White', 'Gray', 'Brown'] },

  // Sofa - 5 products
  { name: 'Leather Sofa 3 Seater', price: 1299.99, desc: 'Genuine leather 3-seater sofa.', stock: 8, images: ['/assets/images/product-bigsofa.png'], brand: 'LeatherLux', category: 'Sofa', size: ['L', 'XL'], colors: ['Black', 'Brown', 'Tan'] },
  { name: 'Fabric Sofa Modern', price: 799.99, desc: 'Contemporary fabric sofa in many colors.', stock: 12, images: ['/assets/images/product-sofa.png'], brand: 'FabricHome', category: 'Sofa', size: ['M', 'L'], colors: ['Gray', 'Blue', 'Green'] },
  { name: 'Recliner Sofa Electric', price: 1499.99, desc: 'Power reclining sofa with USB ports.', stock: 6, images: ['/assets/images/product-bigsofa.png'], brand: 'ComfortZone', category: 'Sofa', size: ['L', 'XL'], colors: ['Dark Gray', 'Brown', 'Black'] },
  { name: 'Chaise Lounge Sofa', price: 999.99, desc: 'Sofa with extendable chaise section.', stock: 10, images: ['/assets/images/product-sofa.png'], brand: 'LoungeLux', category: 'Sofa', size: ['L'], colors: ['Beige', 'Gray', 'Navy'] },
  { name: 'Sleeper Sofa Queen', price: 899.99, desc: 'Convertible sofa bed with mattress.', stock: 14, images: ['/assets/images/product-bigsofa.png'], brand: 'FlexSleep', category: 'Sofa', size: ['M', 'L'], colors: ['Gray', 'Beige', 'Blue'] },
];

const seedMoreProducts = async () => {
  try {
    await mongoose.connect(process.env.DATABASE_URL || 'mongodb://localhost:27017/ecommerce');
    console.log('Connected to MongoDB');

    const existingCount = await Product.countDocuments();
    console.log(`Existing products: ${existingCount}`);

    // Check which products already exist
    const existingNames = new Set();
    const existingProducts = await Product.find({}, 'name').lean();
    existingProducts.forEach(p => existingNames.add(p.name));

    // Filter out products that already exist
    const newProducts = additionalProducts.filter(p => !existingNames.has(p.name));

    if (newProducts.length === 0) {
      console.log('All products already exist. No new products to add.');
    } else {
      await Product.insertMany(newProducts);
      console.log(`Successfully added ${newProducts.length} new products!`);
    }

    console.log('Total products now:', await Product.countDocuments());

    // Show category counts
    const categories = await Product.aggregate([
      { $group: { _id: '$category', count: { $sum: 1 } } },
      { $sort: { _id: 1 } }
    ]);
    console.log('\nCategory breakdown:');
    categories.forEach(cat => {
      console.log(`  ${cat._id}: ${cat.count} products`);
    });

    await mongoose.disconnect();
    console.log('\nDisconnected from MongoDB');
    process.exit(0);
  } catch (error) {
    console.error('Error:', error.message);
    process.exit(1);
  }
};

seedMoreProducts();
