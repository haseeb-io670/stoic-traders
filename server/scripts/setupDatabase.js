import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User from '../models/User.js';
import Product from '../models/Product.js';
import Contact from '../models/Contact.js';

// Load environment variables
dotenv.config();

const setupDatabase = async () => {
  try {
    console.log('Connecting to MongoDB...');
    console.log('Connection string:', process.env.MONGODB_URI?.replace(/:[^:@]*@/, ':****@'));
    
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Connected to MongoDB successfully!');

    // Create admin user
    console.log('\n📝 Creating admin user...');
    const existingUser = await User.findOne({ email: 'haseebsajjadio670@gmail.com' });
    
    if (existingUser) {
      console.log('⚠️  User already exists:', existingUser.email);
      console.log('User details:', {
        id: existingUser._id,
        username: existingUser.username,
        email: existingUser.email,
        role: existingUser.role
      });
    } else {
      const newUser = new User({
        username: 'haseeb',
        email: 'haseebsajjadio670@gmail.com',
        password: 'haseeb',
        role: 'admin',
        firstName: 'Haseeb',
        lastName: 'Sajjad',
        isActive: true
      });

      await newUser.save();
      console.log('✅ Admin user created successfully!');
      console.log('User details:', {
        id: newUser._id,
        username: newUser.username,
        email: newUser.email,
        role: newUser.role,
        firstName: newUser.firstName,
        lastName: newUser.lastName
      });
    }

    // Create default admin user from env
    console.log('\n📝 Creating default admin user...');
    const defaultAdminEmail = process.env.ADMIN_EMAIL || 'admin@stoictrader.com';
    const existingDefaultAdmin = await User.findOne({ email: defaultAdminEmail });
    
    if (!existingDefaultAdmin) {
      const defaultAdmin = new User({
        username: process.env.ADMIN_USERNAME || 'admin',
        email: defaultAdminEmail,
        password: process.env.ADMIN_PASSWORD || 'admin123',
        role: 'admin',
        firstName: 'Admin',
        lastName: 'User',
        isActive: true
      });

      await defaultAdmin.save();
      console.log('✅ Default admin user created successfully!');
      console.log('Default admin details:', {
        email: defaultAdmin.email,
        username: defaultAdmin.username,
        role: defaultAdmin.role
      });
    } else {
      console.log('⚠️  Default admin user already exists:', defaultAdminEmail);
    }

    // Check collections
    console.log('\n📊 Database collections status:');
    const userCount = await User.countDocuments();
    const productCount = await Product.countDocuments();
    const contactCount = await Contact.countDocuments();
    
    console.log(`- Users: ${userCount}`);
    console.log(`- Products: ${productCount}`);
    console.log(`- Contacts: ${contactCount}`);

    console.log('\n🎉 Database setup completed successfully!');
    console.log('\n📋 Login credentials:');
    console.log('1. Custom Admin:');
    console.log('   Email: haseebsajjadio670@gmail.com');
    console.log('   Password: haseeb');
    console.log('2. Default Admin:');
    console.log(`   Email: ${defaultAdminEmail}`);
    console.log(`   Password: ${process.env.ADMIN_PASSWORD || 'admin123'}`);

  } catch (error) {
    console.error('❌ Error setting up database:', error.message);
    
    if (error.message.includes('IP')) {
      console.log('\n💡 Troubleshooting tips:');
      console.log('1. Make sure your IP address is whitelisted in MongoDB Atlas');
      console.log('2. Check your MongoDB Atlas cluster settings');
      console.log('3. Verify the connection string and password are correct');
    }
  } finally {
    await mongoose.disconnect();
    console.log('\n🔌 Disconnected from MongoDB');
  }
};

setupDatabase();