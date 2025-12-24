import express from 'express';
import {
  getAllLocations,
  getLocationById,
  createLocation,
  updateLocation,
  deleteLocation
} from '../controllers/location.controller.js';
import { protect, admin } from '../middleware/auth.middleware.js';

const router = express.Router();

// GET /api/locations - Get all locations
router.get('/', getAllLocations);

// GET /api/locations/:id - Get location by ID
router.get('/:id', getLocationById);

// Admin routes
router.route('/')
  .post(protect, admin, createLocation);

router.route('/:id')
  .put(protect, admin, updateLocation)
  .delete(protect, admin, deleteLocation);

export default router;