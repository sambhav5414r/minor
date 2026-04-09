import mongoose from 'mongoose';
import dotenv from 'dotenv';
import axios from 'axios';

dotenv.config();

// Import the actual User model
import User from './models/User.mjs';

const testApiLogin = async () => {
  try {
    // First ensure admin exists
    await mongoose.connect(process.env.DATABASE_URL || 'mongodb://localhost:27017/ecommerce');
    console.log('Connected to MongoDB');

    // Check if admin exists
    const admin = await User.findOne({ username: 'admin' });
    if (!admin) {
      console.log('Creating admin user...');
      const adminUser = new User({
        fullName: 'Admin User',
        email: 'admin@example.com',
        username: 'admin',
        password: 'admin123',
        passwordConfirm: 'admin123',
        phone: '1234567890',
        role: 'admin'
      });
      await adminUser.save();
      console.log('Admin user created');
    } else {
      console.log('Admin user exists');
    }

    await mongoose.disconnect();

    // Now test the API login
    console.log('\nTesting API login...');
    const response = await axios.post('http://localhost:3000/api/users/login', {
      username: 'admin',
      password: 'admin123'
    });
    
    console.log('Login successful!');
    console.log('Response:', response.data);
    
  } catch (error) {
    console.error('Error:', error.message);
    if (error.response) {
      console.error('Response status:', error.response.status);
      console.error('Response data:', error.response.data);
    }
    process.exit(1);
  }
};

testApiLogin();

