import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();

// Import the actual User model
import User from './models/User.mjs';

const seedAdmin = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.DATABASE_URL || 'mongodb://localhost:27017/ecommerce');
    console.log('Connected to MongoDB');

    // Delete existing admins if exists
    await User.deleteMany({ role: 'admin' });
    
    // Create admin users
    const admins = [
      {
        fullName: 'Isha Admin',
        email: 'isha@admin.com',
        username: 'isha',
        password: 'isha1234',
        passwordConfirm: 'isha1234',
        phone: '1234567891',
        role: 'admin'
      },
      {
        fullName: 'Sahaj Admin',
        email: 'sahaj@admin.com',
        username: 'sahaj',
        password: 'sahaj1234',
        passwordConfirm: 'sahaj1234',
        phone: '1234567892',
        role: 'admin'
      },
      {
        fullName: 'Sambhav Admin',
        email: 'sambhav@admin.com',
        username: 'sambhav',
        password: 'sambhav1234',
        passwordConfirm: 'sambhav1234',
        phone: '1234567893',
        role: 'admin'
      }
    ];

    for (const adminData of admins) {
      const adminUser = new User(adminData);
      await adminUser.save();
      console.log(`Admin created: ${adminData.username} (Password: ${adminData.password})`);
    }

    console.log('All admin users created successfully!');

    await mongoose.disconnect();
    console.log('Disconnected from MongoDB');
    process.exit(0);
  } catch (error) {
    console.error('Error:', error.message);
    process.exit(1);
  }
};

seedAdmin();
