/* eslint-env node */
import mongoose from 'mongoose';
import Car from '../models/Car.model.js';
import dotenv from 'dotenv';

dotenv.config();

// Sample car data with additional fields
const carsData = [
  { 
    brand: 'Toyota', 
    model: 'Camry', 
    type: 'Sedan', 
    price: 45, 
    seats: 5, 
    transmission: 'Automatic', 
    image: 'https://image.shutterstock.com/image-photo/sleek-modern-white-family-car-260nw-2579318219.jpg',
    description: 'The Toyota Camry offers excellent fuel efficiency and a comfortable ride. Perfect for business trips or family vacations.',
    images: [
      'https://image.shutterstock.com/image-photo/sleek-modern-white-family-car-260nw-2579318219.jpg',
      'https://image.shutterstock.com/image-photo/sleek-modern-white-family-car-260nw-2579318219.jpg',
      'https://image.shutterstock.com/image-photo/sleek-modern-white-family-car-260nw-2579318219.jpg'
    ],
    doors: 4,
    luggage: '2 large bags',
    fuelType: 'Hybrid',
    engine: '2.5L 4-Cylinder',
    horsepower: '203 hp',
    topSpeed: '120 mph',
    acceleration: '0-60 mph in 8.2s',
    year: 2023,
    rating: 4.6,
    reviews: 24
  },
  { 
    brand: 'Honda', 
    model: 'CR-V', 
    type: 'SUV', 
    price: 55, 
    seats: 5, 
    transmission: 'Automatic', 
    image: 'https://image.shutterstock.com/image-photo/modern-black-suv-parked-on-260nw-2641725041.jpg',
    description: 'The Honda CR-V combines practicality with style. Spacious interior and advanced safety features make it ideal for families.',
    images: [
      'https://image.shutterstock.com/image-photo/modern-black-suv-parked-on-260nw-2641725041.jpg',
      'https://image.shutterstock.com/image-photo/modern-black-suv-parked-on-260nw-2641725041.jpg',
      'https://image.shutterstock.com/image-photo/modern-black-suv-parked-on-260nw-2641725041.jpg'
    ],
    doors: 4,
    luggage: '3 large bags',
    fuelType: 'Gasoline',
    engine: '1.5L Turbocharged 4-Cylinder',
    horsepower: '190 hp',
    topSpeed: '115 mph',
    acceleration: '0-60 mph in 7.8s',
    year: 2023,
    rating: 4.7,
    reviews: 32
  },
  { 
    brand: 'Ford', 
    model: 'Mustang', 
    type: 'Sports', 
    price: 85, 
    seats: 4, 
    transmission: 'Manual', 
    image: 'https://pngimg.com/uploads/ford/small/ford_PNG102944.png',
    description: 'Experience the thrill of American muscle with the Ford Mustang. Powerful engine and iconic design for unforgettable drives.',
    images: [
      'https://pngimg.com/uploads/ford/small/ford_PNG102943.png',
      'https://via.placeholder.com/600x400/4a1010/ffffff.png?text=Ford+Mustang+Side',
      'https://pngimg.com/uploads/ford/small/ford_PNG102944.png'
    ],
    doors: 2,
    luggage: '1 large bag',
    fuelType: 'Gasoline',
    engine: '5.0L V8',
    horsepower: '450 hp',
    topSpeed: '155 mph',
    acceleration: '0-60 mph in 4.5s',
    year: 2023,
    rating: 4.8,
    reviews: 18
  },
  { 
    brand: 'Tesla', 
    model: 'Model 3', 
    type: 'Electric', 
    price: 75, 
    seats: 5, 
    transmission: 'Automatic', 
    image: 'https://pngimg.com/uploads/tesla_car/small/tesla_car_PNG55.png',
    description: 'The Tesla Model 3 delivers exceptional performance and cutting-edge technology. Zero emissions with impressive range.',
    images: [
      'https://pngimg.com/uploads/tesla_car/small/tesla_car_PNG54.png',
      'https://pngimg.com/uploads/tesla_car/small/tesla_car_PNG51.png',
      'https://pngimg.com/uploads/tesla_car/small/tesla_car_PNG45.png'
    ],
    doors: 4,
    luggage: '2 large bags',
    fuelType: 'Electric',
    engine: 'Dual Motor',
    horsepower: '283 hp',
    topSpeed: '140 mph',
    acceleration: '0-60 mph in 5.3s',
    year: 2023,
    rating: 4.9,
    reviews: 42
  },
  { 
    brand: 'Hyundai', 
    model: 'Elantra', 
    type: 'Sedan', 
    price: 40, 
    seats: 5, 
    transmission: 'Automatic', 
    image: 'https://pngimg.com/uploads/hyundai/small/hyundai_PNG11243.png',
    description: 'The Hyundai Elantra offers great value with a comfortable ride and modern features. Reliable choice for daily commuting.',
    images: [
      'https://pngimg.com/uploads/hyundai/small/hyundai_PNG11238.png',
      'https://pngimg.com/uploads/hyundai/small/hyundai_PNG11237.png',
      'https://pngimg.com/uploads/hyundai/small/hyundai_PNG11217.png'
    ],
    doors: 4,
    luggage: '2 medium bags',
    fuelType: 'Gasoline',
    engine: '2.0L 4-Cylinder',
    horsepower: '147 hp',
    topSpeed: '115 mph',
    acceleration: '0-60 mph in 9.2s',
    year: 2023,
    rating: 4.4,
    reviews: 15
  },
  { 
    brand: 'Jeep', 
    model: 'Wrangler', 
    type: 'SUV', 
    price: 65, 
    seats: 5, 
    transmission: 'Manual', 
    image: '',
    description: 'The Jeep Wrangler is built for adventure. Rugged capability meets modern comfort for off-road enthusiasts.',
    images: [
      'https://pngimg.com/uploads/jeep/small/jeep_PNG46.png',
      'https://pngimg.com/uploads/jeep/jeep_PNG49.png',
      'https://pngimg.com/uploads/jeep/jeep_PNG49.png'
    ],
    doors: 2,
    luggage: '2 medium bags',
    fuelType: 'Gasoline',
    engine: '3.6L V6',
    horsepower: '285 hp',
    topSpeed: '115 mph',
    acceleration: '0-60 mph in 6.5s',
    year: 2023,
    rating: 4.7,
    reviews: 28
  },
  { 
    brand: 'BMW', 
    model: 'X5', 
    type: 'SUV', 
    price: 95, 
    seats: 5, 
    transmission: 'Automatic', 
    image: 'https://pngimg.com/uploads/bmw/small/bmw_PNG1693.png',
    description: 'The BMW X5 combines luxury with performance. Premium materials and advanced technology create an exceptional driving experience.',
    images: [
      'https://pngimg.com/uploads/bmw/small/bmw_PNG1695.png',
      'https://pngimg.com/uploads/bmw/small/bmw_PNG1689.png',
      'https://pngimg.com/uploads/bmw/small/bmw_PNG1694.png'
    ],
    doors: 4,
    luggage: '4 large bags',
    fuelType: 'Gasoline',
    engine: '3.0L Turbocharged Inline-6',
    horsepower: '335 hp',
    topSpeed: '130 mph',
    acceleration: '0-60 mph in 5.3s',
    year: 2023,
    rating: 4.8,
    reviews: 36
  },
  { 
    brand: 'Mazda', 
    model: 'MX-5', 
    type: 'Convertible', 
    price: 60, 
    seats: 2, 
    transmission: 'Manual', 
    image: 'https://pngimg.com/uploads/mazda/small/mazda_PNG29.png',
    description: 'The Mazda MX-5 Miata is the ultimate lightweight sports car. Pure driving joy with an open-top experience.',
    images: [
      'https://pngimg.com/uploads/mazda/small/mazda_PNG34.png',
      'https://pngimg.com/uploads/mazda/mazda_PNG35.png',
      'https://pngimg.com/uploads/mazda/small/mazda_PNG40.png'
    ],
    doors: 2,
    luggage: '1 small bag',
    fuelType: 'Gasoline',
    engine: '2.0L 4-Cylinder',
    horsepower: '181 hp',
    topSpeed: '135 mph',
    acceleration: '0-60 mph in 6.4s',
    year: 2023,
    rating: 4.9,
    reviews: 22
  },
  { 
    brand: 'Volkswagen', 
    model: 'Golf GTI', 
    type: 'Hatchback', 
    price: 55, 
    seats: 5, 
    transmission: 'Manual', 
    image: 'https://via.placeholder.com/600x400/4a1010/ffffff.png?text=VW+Golf+GTI',
    description: 'The Volkswagen Golf GTI delivers hot hatch performance with everyday practicality. Perfect blend of sport and comfort.',
    images: [
      'https://via.placeholder.com/600x400/4a1010/ffffff.png?text=VW+Golf+GTI+Front',
      'https://via.placeholder.com/600x400/4a1010/ffffff.png?text=VW+Golf+GTI+Side',
      'https://via.placeholder.com/600x400/4a1010/ffffff.png?text=VW+Golf+GTI+Interior'
    ],
    color:['blue', 'red', 'black'],
    doors: 4,
    luggage: '2 medium bags',
    fuelType: 'Gasoline',
    engine: '2.0L Turbocharged 4-Cylinder',
    horsepower: '241 hp',
    topSpeed: '155 mph',
    acceleration: '0-60 mph in 6.1s',
    year: 2023,
    rating: 4.7,
    reviews: 29
  },
  { 
    brand: 'Subaru', 
    model: 'WRX', 
    type: 'Sedan', 
    price: 65, 
    seats: 5, 
    transmission: 'Manual', 
    image: 'https://pngimg.com/uploads/subaru/small/subaru_PNG11908.png',
    description: 'The Subaru WRX brings rally-inspired performance to the street. All-wheel drive and turbo power for any road condition.',
    images: [
      'https://pngimg.com/uploads/subaru/small/subaru_PNG11953.png',
      'https://via.placeholder.com/600x400/4a1010/ffffff.png?text=Subaru+WRX+Side',
      'https://pngimg.com/uploads/subaru/small/subaru_PNG11964.png'
    ],
    doors: 4,
    luggage: '2 medium bags',
    fuelType: 'Gasoline',
    engine: '2.4L Turbocharged 4-Cylinder',
    horsepower: '271 hp',
    topSpeed: '145 mph',
    acceleration: '0-60 mph in 5.4s',
    year: 2023,
    rating: 4.6,
    reviews: 25
  },
  { 
    brand: 'Audi', 
    model: 'A4', 
    type: 'Luxury Sedan', 
    price: 75, 
    seats: 5, 
    transmission: 'Automatic', 
    image: 'https://pngimg.com/uploads/audi/small/audi_PNG1718.png',
    description: 'The Audi A4 combines sophisticated design with cutting-edge technology. Premium luxury meets everyday usability.',
    images: [
      'https://pngimg.com/uploads/audi/small/audi_PNG1720.png',
      'https://pngimg.com/uploads/audi/small/audi_PNG1721.png',
      'https://pngimg.com/uploads/audi/small/audi_PNG1723.png'
    ],
    doors: 4,
    luggage: '3 large bags',
    fuelType: 'Gasoline',
    engine: '2.0L Turbocharged 4-Cylinder',
    horsepower: '261 hp',
    topSpeed: '130 mph',
    acceleration: '0-60 mph in 5.8s',
    year: 2023,
    rating: 4.8,
    reviews: 38
  },
  { 
    brand: 'Chevrolet', 
    model: 'Camaro', 
    type: 'Sports', 
    price: 80, 
    seats: 4, 
    transmission: 'Automatic', 
    image: 'https://pngimg.com/uploads/chevrolet/small/%D1%81hevrolet_PNG34.png',
    description: 'The Chevrolet Camaro delivers classic American muscle with modern performance. Bold styling meets powerful acceleration.',
    images: [
      'https://pngimg.com/uploads/chevrolet/small/%D1%81hevrolet_PNG29.png',
      'https://pngimg.com/uploads/chevrolet/small/%D1%81hevrolet_PNG30.png',
      'https://pngimg.com/uploads/chevrolet/small/%D1%81hevrolet_PNG34.png'
    ],
    doors: 2,
    luggage: '1 large bag',
    fuelType: 'Gasoline',
    engine: '3.6L V6',
    horsepower: '335 hp',
    topSpeed: '155 mph',
    acceleration: '0-60 mph in 5.2s',
    year: 2023,
    rating: 4.7,
    reviews: 31
  },
  { 
    brand: 'Nissan', 
    model: 'Altima', 
    type: 'Sedan', 
    price: 45, 
    seats: 5, 
    transmission: 'Automatic', 
    image: 'https://pngimg.com/uploads/nissan/small/nissan_PNG46.png',
    description: 'The Nissan Altima offers reliable comfort with modern features. Great value for business and leisure travel.',
    images: [
      'https://pngimg.com/uploads/nissan/small/nissan_PNG48.png',
      'https://pngimg.com/uploads/nissan/small/nissan_PNG50.png',
      'https://pngimg.com/uploads/nissan/small/nissan_PNG7.png'
    ],
    doors: 4,
    luggage: '2 large bags',
    fuelType: 'Gasoline',
    engine: '2.5L 4-Cylinder',
    horsepower: '188 hp',
    topSpeed: '120 mph',
    acceleration: '0-60 mph in 8.0s',
    year: 2023,
    rating: 4.5,
    reviews: 27
  },
  { 
    brand: 'Porsche', 
    model: '911', 
    type: 'Luxury Sports', 
    price: 150, 
    seats: 4, 
    transmission: 'Automatic', 
    image: 'https://pngimg.com/uploads/porsche/small/porsche_PNG102855.png',
    description: 'The Porsche 911 represents the pinnacle of sports car engineering. Timeless design meets extraordinary performance.',
    images: [
      'https://pngimg.com/uploads/porsche/small/porsche_PNG102861.png',
      'https://pngimg.com/uploads/porsche/small/porsche_PNG102858.png',
      'https://pngimg.com/uploads/porsche/small/porsche_PNG102862.png'
    ],
    doors: 2,
    luggage: '1 medium bag',
    fuelType: 'Gasoline',
    engine: '3.0L Twin-Turbocharged Flat-6',
    horsepower: '443 hp',
    topSpeed: '190 mph',
    acceleration: '0-60 mph in 3.5s',
    year: 2023,
    rating: 4.9,
    reviews: 45
  },
  { 
    brand: 'Kia', 
    model: 'Forte', 
    type: 'Compact', 
    price: 35, 
    seats: 5, 
    transmission: 'Automatic', 
    image: 'https://via.placeholder.com/600x400/4a1010/ffffff.png?text=Kia+Forte',
    description: 'The Kia Forte delivers excellent value with modern styling and features. Perfect for budget-conscious travelers.',
    images: [
      'https://via.placeholder.com/600x400/4a1010/ffffff.png?text=Kia+Forte+Front',
      'https://via.placeholder.com/600x400/4a1010/ffffff.png?text=Kia+Forte+Side',
      'https://via.placeholder.com/600x400/4a1010/ffffff.png?text=Kia+Forte+Interior'
    ],
    doors: 4,
    luggage: '2 medium bags',
    fuelType: 'Gasoline',
    engine: '2.0L 4-Cylinder',
    horsepower: '147 hp',
    topSpeed: '120 mph',
    acceleration: '0-60 mph in 8.7s',
    year: 2023,
    rating: 4.3,
    reviews: 19
  },
  { 
    brand: 'Mercedes-Benz', 
    model: 'C-Class', 
    type: 'Luxury Sedan', 
    price: 85, 
    seats: 5, 
    transmission: 'Automatic', 
    image: 'https://via.placeholder.com/600x400/4a1010/ffffff.png?text=Mercedes+C-Class',
    description: 'The Mercedes-Benz C-Class sets the standard for luxury sedans. Premium comfort meets advanced technology.',
    images: [
      'https://via.placeholder.com/600x400/4a1010/ffffff.png?text=Mercedes+C-Class+Front',
      'https://via.placeholder.com/600x400/4a1010/ffffff.png?text=Mercedes+C-Class+Side',
      'https://via.placeholder.com/600x400/4a1010/ffffff.png?text=Mercedes+C-Class+Interior'
    ],
    doors: 4,
    luggage: '3 large bags',
    fuelType: 'Gasoline',
    engine: '2.0L Turbocharged 4-Cylinder',
    horsepower: '255 hp',
    topSpeed: '130 mph',
    acceleration: '0-60 mph in 5.9s',
    year: 2023,
    rating: 4.8,
    reviews: 41
  },
  { 
    brand: 'Honda', 
    model: 'Civic Si', 
    type: 'Sport Compact', 
    price: 50, 
    seats: 5, 
    transmission: 'Manual', 
    image: 'https://via.placeholder.com/600x400/4a1010/ffffff.png?text=Honda+Civic+Si',
    description: 'The Honda Civic Si offers sporty performance with everyday practicality. Perfect for enthusiasts who need versatility.',
    images: [
      'https://via.placeholder.com/600x400/4a1010/ffffff.png?text=Honda+Civic+Si+Front',
      'https://via.placeholder.com/600x400/4a1010/ffffff.png?text=Honda+Civic+Si+Side',
      'https://via.placeholder.com/600x400/4a1010/ffffff.png?text=Honda+Civic+Si+Interior'
    ],
    doors: 4,
    luggage: '2 medium bags',
    fuelType: 'Gasoline',
    engine: '1.5L Turbocharged 4-Cylinder',
    horsepower: '200 hp',
    topSpeed: '137 mph',
    acceleration: '0-60 mph in 6.8s',
    year: 2023,
    rating: 4.6,
    reviews: 33
  },
  { 
    brand: 'Lexus', 
    model: 'ES', 
    type: 'Luxury Sedan', 
    price: 90, 
    seats: 5, 
    transmission: 'Automatic', 
    image: 'https://via.placeholder.com/600x400/4a1010/ffffff.png?text=Lexus+ES',
    description: 'The Lexus ES combines refined luxury with exceptional reliability. Smooth, quiet, and comfortable for any journey.',
    images: [
      'https://via.placeholder.com/600x400/4a1010/ffffff.png?text=Lexus+ES+Front',
      'https://via.placeholder.com/600x400/4a1010/ffffff.png?text=Lexus+ES+Side',
      'https://via.placeholder.com/600x400/4a1010/ffffff.png?text=Lexus+ES+Interior'
    ],
    doors: 4,
    luggage: '3 large bags',
    fuelType: 'Hybrid',
    engine: '2.5L 4-Cylinder Hybrid',
    horsepower: '215 hp',
    topSpeed: '112 mph',
    acceleration: '0-60 mph in 8.1s',
    year: 2023,
    rating: 4.7,
    reviews: 35
  },
  { 
    brand: 'Ford', 
    model: 'Mustang GT', 
    type: 'Sports', 
    price: 95, 
    seats: 4, 
    transmission: 'Manual', 
    image: 'https://via.placeholder.com/600x400/4a1010/ffffff.png?text=Ford+Mustang+GT',
    description: 'The Ford Mustang GT delivers iconic American muscle with a powerful V8. Pure performance and unmistakable style.',
    images: [
      'https://via.placeholder.com/600x400/4a1010/ffffff.png?text=Ford+Mustang+GT+Front',
      'https://via.placeholder.com/600x400/4a1010/ffffff.png?text=Ford+Mustang+GT+Side',
      'https://via.placeholder.com/600x400/4a1010/ffffff.png?text=Ford+Mustang+GT+Interior'
    ],
    doors: 2,
    luggage: '1 medium bag',
    fuelType: 'Gasoline',
    engine: '5.0L V8',
    horsepower: '450 hp',
    topSpeed: '163 mph',
    acceleration: '0-60 mph in 4.2s',
    year: 2023,
    rating: 4.8,
    reviews: 52
  },
  { 
    brand: 'BMW', 
    model: '3 Series', 
    type: 'Luxury Sedan', 
    price: 70, 
    seats: 5, 
    transmission: 'Automatic', 
    image: 'https://via.placeholder.com/600x400/4a1010/ffffff.png?text=BMW+3+Series',
    description: 'The BMW 3 Series sets the benchmark for sports sedans. Perfect balance of luxury, performance, and handling.',
    images: [
      'https://via.placeholder.com/600x400/4a1010/ffffff.png?text=BMW+3+Series+Front',
      'https://via.placeholder.com/600x400/4a1010/ffffff.png?text=BMW+3+Series+Side',
      'https://via.placeholder.com/600x400/4a1010/ffffff.png?text=BMW+3+Series+Interior'
    ],
    doors: 4,
    luggage: '3 large bags',
    fuelType: 'Gasoline',
    engine: '2.0L Turbocharged 4-Cylinder',
    horsepower: '255 hp',
    topSpeed: '130 mph',
    acceleration: '0-60 mph in 5.6s',
    year: 2023,
    rating: 4.7,
    reviews: 44
  },
  { 
    brand: 'Nissan', 
    model: '370Z', 
    type: 'Sports', 
    price: 85, 
    seats: 2, 
    transmission: 'Manual', 
    image: 'https://via.placeholder.com/600x400/4a1010/ffffff.png?text=Nissan+370Z',
    description: 'The Nissan 370Z delivers pure sports car performance with a naturally aspirated V6. Driver-focused and thrilling.',
    images: [
      'https://via.placeholder.com/600x400/4a1010/ffffff.png?text=Nissan+370Z+Front',
      'https://via.placeholder.com/600x400/4a1010/ffffff.png?text=Nissan+370Z+Side',
      'https://via.placeholder.com/600x400/4a1010/ffffff.png?text=Nissan+370Z+Interior'
    ],
    doors: 2,
    luggage: '1 small bag',
    fuelType: 'Gasoline',
    engine: '3.7L V6',
    horsepower: '332 hp',
    topSpeed: '155 mph',
    acceleration: '0-60 mph in 5.1s',
    year: 2023,
    rating: 4.5,
    reviews: 28
  },
  { 
    brand: 'Hyundai', 
    model: 'Veloster N', 
    type: 'Hot Hatch', 
    price: 60, 
    seats: 4, 
    transmission: 'Manual', 
    image: 'https://via.placeholder.com/600x400/4a1010/ffffff.png?text=Hyundai+Veloster+N',
    description: 'The Hyundai Veloster N brings track-ready performance to the street. Turbocharged power and sharp handling.',
    images: [
      'https://via.placeholder.com/600x400/4a1010/ffffff.png?text=Hyundai+Veloster+N+Front',
      'https://via.placeholder.com/600x400/4a1010/ffffff.png?text=Hyundai+Veloster+N+Side',
      'https://via.placeholder.com/600x400/4a1010/ffffff.png?text=Hyundai+Veloster+N+Interior'
    ],
    doors: 3,
    luggage: '2 medium bags',
    fuelType: 'Gasoline',
    engine: '2.0L Turbocharged 4-Cylinder',
    horsepower: '275 hp',
    topSpeed: '155 mph',
    acceleration: '0-60 mph in 5.6s',
    year: 2023,
    rating: 4.6,
    reviews: 31
  },
  { 
    brand: 'Cadillac', 
    model: 'CT5', 
    type: 'Luxury Sedan', 
    price: 78, 
    seats: 5, 
    transmission: 'Automatic', 
    image: 'https://via.placeholder.com/600x400/4a1010/ffffff.png?text=Cadillac+CT5',
    description: 'The Cadillac CT5 delivers American luxury with modern technology. Spacious, comfortable, and sophisticated.',
    images: [
      'https://via.placeholder.com/600x400/4a1010/ffffff.png?text=Cadillac+CT5+Front',
      'https://via.placeholder.com/600x400/4a1010/ffffff.png?text=Cadillac+CT5+Side',
      'https://via.placeholder.com/600x400/4a1010/ffffff.png?text=Cadillac+CT5+Interior'
    ],
    doors: 4,
    luggage: '3 large bags',
    fuelType: 'Gasoline',
    engine: '2.0L Turbocharged 4-Cylinder',
    horsepower: '237 hp',
    topSpeed: '132 mph',
    acceleration: '0-60 mph in 6.9s',
    year: 2023,
    rating: 4.4,
    reviews: 26
  }
];

async function seedCars() {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/car_rental');
    console.log('Connected to MongoDB');

    // Clear existing cars
    await Car.deleteMany({});
    console.log('Cleared existing cars');

    // Insert new cars
    const cars = await Car.insertMany(carsData);
    console.log(`Inserted ${cars.length} cars`);

    // Close connection
    mongoose.connection.close();
    console.log('Disconnected from MongoDB');
  } catch (error) {
    console.error('Error seeding cars:', error);
    mongoose.connection.close();
  }
}

seedCars();