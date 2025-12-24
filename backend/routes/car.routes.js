import express from 'express';
import {
  getAllCars,
  getCarById,
  createCar,
  updateCar,
  deleteCar,
  uploadCarImages
} from '../controllers/car.controller.js';
import { uploadCarImage, handleUploadError } from '../middleware/cloudinary.middleware.js';

const router = express.Router();

// GET /api/cars - Get all cars
router.get('/', getAllCars);

// GET /api/cars/:id - Get car by ID
router.get('/:id', getCarById);

// POST /api/cars - Create a new car
router.post('/', createCar);

// POST /api/cars/:id/upload-images - Upload car images
router.post('/:id/upload-images',
  uploadCarImage.array('images', 10),
  handleUploadError,
  uploadCarImages
);

// PUT /api/cars/:id - Update a car
router.put('/:id', updateCar);

// DELETE /api/cars/:id - Delete a car
router.delete('/:id', deleteCar);

export default router;