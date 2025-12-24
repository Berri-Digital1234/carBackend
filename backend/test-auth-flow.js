import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User from './models/User.model.js';
import { generateToken } from './utils/jwt.utils.js';

dotenv.config();

const testAuthFlow = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/car-rental');
    console.log('Connected to MongoDB');

    // Create a test user
    const userData = {
      name: 'Test User',
      email: 'test@example.com',
      password: 'password123'
    };

    // Check if user already exists
    const existingUser = await User.findOne({ email: userData.email });
    if (existingUser) {
      console.log('User already exists:', existingUser.email);
      // Delete existing user
      await User.deleteOne({ email: userData.email });
      console.log('Deleted existing user');
    }

    // Create new user
    const user = await User.create(userData);
    console.log('User created successfully:', user.email);

    // Test login
    const foundUser = await User.findOne({ email: userData.email });
    if (foundUser && (await foundUser.matchPassword(userData.password))) {
      console.log('Login successful for:', foundUser.email);
      
      // Generate token
      const token = generateToken({ id: foundUser._id });
      console.log('Token generated:', token.substring(0, 20) + '...');
      
      // Test token verification
      try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        console.log('Token verified successfully:', decoded);
      } catch (verifyError) {
        console.error('Token verification failed:', verifyError);
      }
    } else {
      console.log('Login failed: Invalid email or password');
    }

    // Close connection
    mongoose.connection.close();
    console.log('Disconnected from MongoDB');
  } catch (error) {
    console.error('Error:', error);
    mongoose.connection.close();
  }
};

// Import jwt for token verification test
import jwt from 'jsonwebtoken';
testAuthFlow();