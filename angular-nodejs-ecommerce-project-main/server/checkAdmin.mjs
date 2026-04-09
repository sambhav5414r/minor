import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();

// Import the actual User model
import User from './models/User.mjs';

const checkAdmin = async () => {
  try {
    await mongoose.connect(process.env.DATABASE_URL || 'mongodb://localhost:27017/ecommerce');
    console.log('Connected to MongoDB');

    // Find admin user
    const admin = await User.findOne({ username: 'admin' });
    
    if (!admin) {
      console.log('Admin user NOT found!');
    } else {
      console.log('Admin user found!');
      console.log('_id:', admin._id);
      console.log('username:', admin.username);
      console.log('email:', admin.email);
      console.log('role:', admin.role);
      console.log('password length:', admin.password ? admin.password.length : 0);
      console.log('password (first 20 chars):', admin.password ? admin.password.substring(0, 20) : 'N/A');
      
      // Test password directly
      const bcrypt = await import('bcrypt');
      const isMatch = await bcrypt.default.compare('admin123', admin.password);
      console.log('Password match result:', isMatch);
    }

    // List all users
    const allUsers = await User.find({});
    console.log('\nAll users in database:');
    allUsers.forEach(u => {
      console.log(`- ${u.username} (${u.email}) - role: ${u.role}`);
    });

    await mongoose.disconnect();
    process.exit(0);
  } catch (error) {
    console.error('Error:', error.message);
    process.exit(1);
  }
};

checkAdmin();

