import mongoose from 'mongoose';

const carSchema = new mongoose.Schema({
  brand: {
    type: String,
    required: true,
    trim: true
  },
  model: {
    type: String,
    required: true,
    trim: true
  },
  type: {
    type: String,
    required: true,
    trim: true
  },
  price: {
    type: Number,
    required: true,
    min: 0
  },
  seats: {
    type: Number,
    required: true,
    min: 1
  },
  transmission: {
    type: String,
    required: true,
    enum: ['Automatic', 'Manual']
  },
  image: {
    type: String,
    required: true
  },
  // Additional fields for car details page
  description: {
    type: String,
    default: 'Experience the perfect blend of comfort, style, and performance with this exceptional vehicle. Designed for unforgettable journeys, it offers premium amenities and reliable engineering.'
  },
  images: [{
    type: String
  }],
  doors: {
    type: Number,
    default: 4
  },
  luggage: {
    type: String,
    default: '2 bags'
  },
  fuelType: {
    type: String,
    default: 'Petrol'
  },
  engine: {
    type: String,
    default: 'Unknown'
  },
  horsepower: {
    type: String,
    default: 'Unknown'
  },
  topSpeed: {
    type: String,
    default: 'Unknown'
  },
  acceleration: {
    type: String,
    default: 'Unknown'
  },
  year: {
    type: Number,
    default: new Date().getFullYear()
  },
  rating: {
    type: Number,
    default: 4.5,
    min: 0,
    max: 5
  },
  reviews: {
    type: Number,
    default: 12
  }
}, {
  timestamps: true
});

const Car = mongoose.model('Car', carSchema);

export default Car;