import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User from '../models/User.js';

// Load environment variables
dotenv.config();

const quickSetup = async () => {
  try {
    console.log('🚀 Starting Quick Setup...');
    console.log('Connection string:', process.env.MONGODB_URI?.replace(/:[^:@]*@/, ':****@'));
    
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Connected to MongoDB Atlas successfully!');

    // Create your requested admin user
    console.log('\n👤 Creating admin user: haseebsajjadio670@gmail.com');
    
    const existingUser = await User.findOne({ email: 'haseebsajjadio670@gmail.com' });
    
    if (existingUser) {
      console.log('⚠️  User already exists!');
      console.log('User details:', {
        id: existingUser._id,
        username: existingUser.username,
        email: existingUser.email,
        role: existingUser.role,
        firstName: existingUser.firstName,
        lastName: existingUser.lastName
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
      console.log('Login credentials:');
      console.log('📧 Email: haseebsajjadio670@gmail.com');
      console.log('🔑 Password: haseeb');
      console.log('👑 Role: admin');
    }

    // Also create default admin if it doesn't exist
    const defaultAdmin = await User.findOne({ email: 'admin@stoictrader.com' });
    if (!defaultAdmin) {
      const admin = new User({
        username: 'admin',
        email: 'admin@stoictrader.com',
        password: 'admin123',
        role: 'admin',
        firstName: 'Admin',
        lastName: 'User',
        isActive: true
      });
      await admin.save();
      console.log('✅ Default admin user also created!');
    }

    console.log('\n🎉 Setup completed successfully!');
    console.log('\n📋 You can now login with:');
    console.log('1. Email: haseebsajjadio670@gmail.com | Password: haseeb');
    console.log('2. Email: admin@stoictrader.com | Password: admin123');
    console.log('\n🌐 Access the admin panel at: http://localhost:5174/admin');

  } catch (error) {
    console.error('❌ Setup failed:', error.message);
    
    if (error.message.includes('IP')) {
      console.log('\n🔧 To fix this issue:');
      console.log('1. Go to https://cloud.mongodb.com/');
      console.log('2. Select your project and cluster');
      console.log('3. Go to "Network Access" in the left sidebar');
      console.log('4. Click "Add IP Address"');
      console.log('5. Either add your current IP or use 0.0.0.0/0 for all IPs');
      console.log('6. Save and wait a few minutes for the changes to take effect');
      console.log('7. Run this script again: node scripts/quickSetup.js');
    }
  } finally {
    await mongoose.disconnect();
    console.log('🔌 Disconnected from MongoDB');
  }
};

quickSetup();