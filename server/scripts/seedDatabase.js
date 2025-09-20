import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User from '../models/User.js';
import Product from '../models/Product.js';

dotenv.config();

const seedDatabase = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/stoictrader');
    console.log('Connected to MongoDB');

    // Clear existing data
    await User.deleteMany({});
    await Product.deleteMany({});
    console.log('Cleared existing data');

    // Create admin user
    const adminUser = new User({
      username: process.env.ADMIN_USERNAME || 'admin',
      email: process.env.ADMIN_EMAIL || 'admin@stoictrader.com',
      password: process.env.ADMIN_PASSWORD || 'admin123',
      firstName: 'Admin',
      lastName: 'User',
      role: 'admin',
      phone: '+1234567890'
    });

    await adminUser.save();
    console.log('Admin user created:', adminUser.email);

    // Create sample customer
    const customerUser = new User({
      username: 'customer',
      email: 'customer@example.com',
      password: 'customer123',
      firstName: 'John',
      lastName: 'Doe',
      role: 'customer',
      phone: '+1987654321',
      address: {
        street: '123 Main St',
        city: 'New York',
        state: 'NY',
        zipCode: '10001',
        country: 'USA'
      }
    });

    await customerUser.save();
    console.log('Customer user created:', customerUser.email);

    // Create sample products
    const sampleProducts = [
      {
        name: 'Classic Black T-Shirt',
        description: 'Premium cotton t-shirt with a minimalist design. Perfect for everyday wear.',
        category: 'T-Shirts',
        price: {
          original: 29.99,
          discountPercentage: 0
        },
        sizes: [
          { size: 'S', stock: 10 },
          { size: 'M', stock: 15 },
          { size: 'L', stock: 12 },
          { size: 'XL', stock: 8 }
        ],
        images: [
          { url: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500', alt: 'Black T-Shirt', isPrimary: true }
        ],
        colors: [{ name: 'Black', hexCode: '#000000' }],
        material: '100% Cotton',
        brand: 'StoicTrader',
        sku: 'ST001',
        tags: ['basic', 'cotton', 'black'],
        isActive: true,
        isFeatured: true,
        createdBy: adminUser._id
      },
      {
        name: 'White Button-Up Shirt',
        description: 'Crisp white dress shirt perfect for professional settings.',
        category: 'Shirts',
        price: {
          original: 59.99,
          discountPercentage: 15
        },
        sizes: [
          { size: 'S', stock: 8 },
          { size: 'M', stock: 12 },
          { size: 'L', stock: 10 },
          { size: 'XL', stock: 6 }
        ],
        images: [
          { url: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=500', alt: 'White Shirt', isPrimary: true }
        ],
        colors: [{ name: 'White', hexCode: '#FFFFFF' }],
        material: 'Cotton Blend',
        brand: 'StoicTrader',
        sku: 'ST002',
        tags: ['formal', 'white', 'professional'],
        isActive: true,
        isFeatured: false,
        createdBy: adminUser._id
      },
      {
        name: 'Minimalist Hoodie',
        description: 'Comfortable hoodie with clean lines and premium materials.',
        category: 'Hoodies',
        price: {
          original: 79.99,
          discountPercentage: 20
        },
        sizes: [
          { size: 'S', stock: 5 },
          { size: 'M', stock: 8 },
          { size: 'L', stock: 10 },
          { size: 'XL', stock: 7 }
        ],
        images: [
          { url: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=500', alt: 'Gray Hoodie', isPrimary: true }
        ],
        colors: [{ name: 'Gray', hexCode: '#808080' }],
        material: 'Cotton Fleece',
        brand: 'StoicTrader',
        sku: 'ST003',
        tags: ['casual', 'comfortable', 'hoodie'],
        isActive: true,
        isFeatured: true,
        createdBy: adminUser._id
      },
      {
        name: 'Slim Fit Jeans',
        description: 'Modern slim-fit jeans with a comfortable stretch.',
        category: 'Pants',
        price: {
          original: 89.99,
          discountPercentage: 10
        },
        sizes: [
          { size: '30', stock: 6 },
          { size: '32', stock: 10 },
          { size: '34', stock: 8 },
          { size: '36', stock: 5 }
        ],
        images: [
          { url: 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=500', alt: 'Blue Jeans', isPrimary: true }
        ],
        colors: [{ name: 'Dark Blue', hexCode: '#1e3a8a' }],
        material: 'Denim',
        brand: 'StoicTrader',
        sku: 'ST004',
        tags: ['jeans', 'denim', 'slim-fit'],
        isActive: true,
        isFeatured: false,
        createdBy: adminUser._id
      },
      {
        name: 'Leather Wallet',
        description: 'Handcrafted leather wallet with multiple card slots.',
        category: 'Accessories',
        price: {
          original: 49.99,
          discountPercentage: 0
        },
        sizes: [
          { size: 'One Size', stock: 20 }
        ],
        images: [
          { url: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500', alt: 'Brown Leather Wallet', isPrimary: true }
        ],
        colors: [{ name: 'Brown', hexCode: '#8B4513' }],
        material: 'Genuine Leather',
        brand: 'StoicTrader',
        sku: 'ST005',
        tags: ['leather', 'wallet', 'accessories'],
        isActive: true,
        isFeatured: false,
        createdBy: adminUser._id
      }
    ];

    for (const productData of sampleProducts) {
      const product = new Product(productData);
      await product.save();
      console.log('Created product:', product.name);
    }

    console.log('\n✅ Database seeded successfully!');
    console.log('\n📋 Login Credentials:');
    console.log('Admin Email:', adminUser.email);
    console.log('Admin Password:', process.env.ADMIN_PASSWORD || 'admin123');
    console.log('\nCustomer Email:', customerUser.email);
    console.log('Customer Password: customer123');

  } catch (error) {
    console.error('Error seeding database:', error);
  } finally {
    await mongoose.disconnect();
    console.log('Disconnected from MongoDB');
  }
};

// Run the seeder
seedDatabase();