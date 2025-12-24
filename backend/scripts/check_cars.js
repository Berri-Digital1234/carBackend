/* eslint-env node */
import mongoose from 'mongoose';
import Car from '../models/Car.model.js';
import dotenv from 'dotenv';
import { fileURLToPath } from 'url';
import { dirname } from 'path';
import { join } from 'path';

// Get the directory name
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Load environment variables from the correct path
dotenv.config({ path: join(__dirname, '..', '.env') });

const checkCars = async () => {
  try {
    console.log('MONGODB_URI from env:', process.env.MONGODB_URI);
    
    // Fallback to default if not found
    const mongoURI = process.env.MONGODB_URI || 'mongodb://localhost:27017/car_rental';
    console.log('Using MongoDB URI:', mongoURI);
    
    // Connect to MongoDB
    await mongoose.connect(mongoURI);
    console.log('Connected to MongoDB');

    // Check if cars exist
    const cars = await Car.find();
    console.log(`Found ${cars.length} cars in database`);

    if (cars.length === 0) {
      console.log('Adding sample cars...');
      
      // Sample car data
      const sampleCars = [
        {
          brand: 'Toyota',
          model: 'Camry',
          type: 'Sedan',
          price: 7500,
          seats: 5,
          transmission: 'Automatic',
          image: 'https://placehold.co/300x200?text=Toyota+Camry'
        },
        {
          brand: 'Honda',
          model: 'Civic',
          type: 'Sedan',
          price: 6500,
          seats: 5,
          transmission: 'Manual',
          image: 'https://placehold.co/300x200?text=Honda+Civic'
        },
        {
          brand: 'Ford',
          model: 'Explorer',
          type: 'SUV',
          price: 9500,
          seats: 7,
          transmission: 'Automatic',
          image: 'https://placehold.co/300x200?text=Ford+Explorer'
        },
        {
          brand: 'BMW',
          model: 'X5',
          type: 'Luxury SUV',
          price: 15000,
          seats: 5,
          transmission: 'Automatic',
          image: 'https://placehold.co/300x200?text=BMW+X5'
        },
        {
          brand: 'Mercedes',
          model: 'C-Class',
          type: 'Luxury Sedan',
          price: 12000,
          seats: 5,
          transmission: 'Automatic',
          image: 'https://placehold.co/300x200?text=Mercedes+C-Class'
        },
        {
          brand: 'Tesla',
          model: 'Model 3',
          type: 'Electric',
          price: 11000,
          seats: 5,
          transmission: 'Automatic',
          image: 'https://placehold.co/300x200?text=Tesla+Model+3'
        }
      ];

      // Insert sample cars
      const insertedCars = await Car.insertMany(sampleCars);
      console.log(`Added ${insertedCars.length} sample cars to database`);
    } else {
      console.log('Cars already exist in database:');
      cars.forEach(car => {
        console.log(`- ${car.brand} ${car.model} (${car.type}) - ₦${car.price}/day`);
      });
    }

    // Close connection
    await mongoose.connection.close();
    console.log('Disconnected from MongoDB');
  } catch (error) {
    console.error('Error:', error.message);
    process.exit(1);
  }
};

checkCars();