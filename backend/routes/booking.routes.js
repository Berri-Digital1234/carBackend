import express from 'express';
import {
  createBooking,
  getUserBookings,
  getAllBookings,
  getBookingById,
  updateBooking,
  updateBookingStatus,
  cancelBooking,
  deleteBooking,
  generateReceipt
} from '../controllers/booking.controller.js';
import { protect, admin } from '../middleware/auth.middleware.js';

const router = express.Router();

// All routes are protected
router.route('/')
  .post(protect, createBooking)
  .get(protect, getUserBookings);

// Admin route to get all bookings
router.route('/all')
  .get(protect, admin, getAllBookings);

// Specific booking routes
router.route('/:id')
  .get(protect, getBookingById)
  .put(protect, updateBooking)
  .delete(protect, admin, deleteBooking);

// Update booking status (admin only)
router.route('/:id/status')
  .put(protect, admin, updateBookingStatus);

// Cancel booking (user or admin)
router.route('/:id/cancel')
  .put(protect, cancelBooking);

// Generate receipt PDF
router.route('/:id/receipt')
  .get(protect, generateReceipt);

export default router;