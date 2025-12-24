/* eslint-env node */
import mongoose from 'mongoose';
import Location from '../models/Location.model.js';
import dotenv from 'dotenv';

dotenv.config();

// Sample location data
const locationsData = [
  {
    name: 'Downtown Office',
    address: '123 Main Street, Downtown, Lagos',
    phone: '+234 1 234 5678',
    hours: 'Mon-Sun: 7:00 AM - 10:00 PM',
    coordinates: {
      lat: 6.4572,
      lng: 3.3923
    }
  },
  {
    name: 'Airport Location',
    address: 'Murtala Muhammed International Airport, Ikeja',
    phone: '+234 1 234 5679',
    hours: '24/7',
    coordinates: {
      lat: 6.5965,
      lng: 3.3235
    }
  },
  {
    name: 'Victoria Island Branch',
    address: '456 Victoria Island, Lagos',
    phone: '+234 1 234 5680',
    hours: 'Mon-Sun: 6:00 AM - 11:00 PM',
    coordinates: {
      lat: 6.4281,
      lng: 3.4219
    }
  },
  {
    name: 'Lekki Office',
    address: '789 Lekki Phase 1, Lagos',
    phone: '+234 1 234 5681',
    hours: 'Mon-Sun: 7:00 AM - 10:00 PM',
    coordinates: {
      lat: 6.4474,
      lng: 3.5532
    }
  },
  {
    name: 'Surulere Branch',
    address: '101 Surulere, Lagos',
    phone: '+234 1 234 5682',
    hours: 'Mon-Sun: 8:00 AM - 9:00 PM',
    coordinates: {
      lat: 6.4922,
      lng: 3.3541
    }
  }
];

async function seedLocations() {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/car_rental');
    console.log('Connected to MongoDB');

    // Clear existing locations
    await Location.deleteMany({});
    console.log('Cleared existing locations');

    // Insert new locations
    const locations = await Location.insertMany(locationsData);
    console.log(`Inserted ${locations.length} locations`);

    // Close connection
    mongoose.connection.close();
    console.log('Disconnected from MongoDB');
  } catch (error) {
    console.error('Error seeding locations:', error);
    mongoose.connection.close();
  }
}

seedLocations();