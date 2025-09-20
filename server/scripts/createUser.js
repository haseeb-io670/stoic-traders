import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User from '../models/User.js';

// Load environment variables
dotenv.config();

const createUser = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');

    // Check if user already exists
    const existingUser = await User.findOne({ email: 'haseebsajjadio670@gmail.com' });
    
    if (existingUser) {
      console.log('User already exists:', existingUser.email);
      return;
    }

    // Create new user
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
    console.log('User created successfully:', newUser.email);
    console.log('User details:', {
      id: newUser._id,
      username: newUser.username,
      email: newUser.email,
      role: newUser.role,
      firstName: newUser.firstName,
      lastName: newUser.lastName
    });

  } catch (error) {
    console.error('Error creating user:', error);
  } finally {
    await mongoose.disconnect();
    console.log('Disconnected from MongoDB');
  }
};

createUser();