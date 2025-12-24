import Car from '../models/Car.model.js';

// Get all cars
export const getAllCars = async (req, res) => {
  try {
    console.log('getAllCars called');
    const cars = await Car.find();
    console.log('Found', cars.length, 'cars');
    res.status(200).json(cars);
  } catch (error) {
    console.error('Error fetching cars:', error);
    res.status(500).json({ message: 'Failed to fetch cars' });
  }
};

// Get car by ID
export const getCarById = async (req, res) => {
  try {
    console.log('getCarById called with id:', req.params.id);
    const { id } = req.params;
    const car = await Car.findById(id);

    if (!car) {
      return res.status(404).json({ message: 'Car not found' });
    }

    res.status(200).json(car);
  } catch (error) {
    console.error('Error fetching car:', error);
    res.status(500).json({ message: 'Failed to fetch car' });
  }
};

// Create a new car
export const createCar = async (req, res) => {
  try {
    const {
      brand,
      model,
      type,
      price,
      seats,
      transmission,
      image,
      description,
      images,
      doors,
      luggage,
      fuelType,
      engine,
      horsepower,
      topSpeed,
      acceleration,
      year,
      rating,
      reviews
    } = req.body;

    const newCar = new Car({
      brand,
      model,
      type,
      price,
      seats,
      transmission,
      image,
      description,
      images,
      doors,
      luggage,
      fuelType,
      engine,
      horsepower,
      topSpeed,
      acceleration,
      year,
      rating,
      reviews
    });

    const savedCar = await newCar.save();
    res.status(201).json(savedCar);
  } catch (error) {
    console.error('Error creating car:', error);
    res.status(500).json({ message: 'Failed to create car' });
  }
};

// Update a car
export const updateCar = async (req, res) => {
  try {
    const { id } = req.params;
    const {
      brand,
      model,
      type,
      price,
      seats,
      transmission,
      image,
      description,
      images,
      doors,
      luggage,
      fuelType,
      engine,
      horsepower,
      topSpeed,
      acceleration,
      year,
      rating,
      reviews
    } = req.body;

    const updatedCar = await Car.findByIdAndUpdate(
      id,
      {
        brand,
        model,
        type,
        price,
        seats,
        transmission,
        image,
        description,
        images,
        doors,
        luggage,
        fuelType,
        engine,
        horsepower,
        topSpeed,
        acceleration,
        year,
        rating,
        reviews
      },
      { new: true, runValidators: true }
    );

    if (!updatedCar) {
      return res.status(404).json({ message: 'Car not found' });
    }

    res.status(200).json(updatedCar);
  } catch (error) {
    console.error('Error updating car:', error);
    res.status(500).json({ message: 'Failed to update car' });
  }
};

// Delete a car
export const deleteCar = async (req, res) => {
  try {
    const { id } = req.params;

    const deletedCar = await Car.findByIdAndDelete(id);

    if (!deletedCar) {
      return res.status(404).json({ message: 'Car not found' });
    }

    res.status(200).json({ message: 'Car deleted successfully' });
  } catch (error) {
    console.error('Error deleting car:', error);
    res.status(500).json({ message: 'Failed to delete car' });
  }
};

// Upload car images
export const uploadCarImages = async (req, res) => {
  try {
    const { id } = req.params;

    // Check if car exists
    const car = await Car.findById(id);
    if (!car) {
      return res.status(404).json({ message: 'Car not found' });
    }

    // Check if files were uploaded
    if (!req.files || req.files.length === 0) {
      return res.status(400).json({ message: 'No images uploaded' });
    }

    // Get the uploaded image URLs from Cloudinary
    const imageUrls = req.files.map(file => file.path);

    // Update car with new images
    if (!car.images) {
      car.images = [];
    }
    car.images.push(...imageUrls);

    // If this is the first image and there's no main image, set it
    if (!car.image && imageUrls.length > 0) {
      car.image = imageUrls[0];
    }

    await car.save();

    res.status(200).json({
      message: 'Images uploaded successfully',
      car,
      uploadedImages: imageUrls
    });
  } catch (error) {
    console.error('Error uploading car images:', error);
    res.status(500).json({ message: 'Failed to upload images' });
  }
};