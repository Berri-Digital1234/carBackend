import Booking from '../models/Booking.model.js';
import Car from '../models/Car.model.js';
import User from '../models/User.model.js';
import { generateReceiptPDF } from '../utils/receiptGenerator.js';

// Create a new booking
export const createBooking = async (req, res) => {
  try {
    const { carId, pickupDate, returnDate } = req.body;

    // Validate dates
    const pickup = new Date(pickupDate);
    const returns = new Date(returnDate);
    
    if (pickup >= returns) {
      return res.status(400).json({ message: 'Return date must be after pickup date' });
    }

    // Calculate rental days
    const diffTime = Math.abs(returns - pickup);
    const rentalDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    // Get car details
    const car = await Car.findById(carId);
    if (!car) {
      return res.status(404).json({ message: 'Car not found' });
    }

    // Calculate total price
    const totalPrice = rentalDays * car.price;

    // Create booking
    const booking = await Booking.create({
      user: req.user._id,
      car: carId,
      pickupDate: pickup,
      returnDate: returns,
      totalPrice,
      rentalDays
    });

    // Populate car and user details
    await booking.populate('car', 'brand model');
    await booking.populate('user', 'name email');

    res.status(201).json(booking);
  } catch (error) {
    console.error('Booking creation error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Get all bookings for logged in user
export const getUserBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({ user: req.user._id })
      .populate('car', 'brand model image')
      .populate('user', 'name')
      .sort({ createdAt: -1 });

    res.json(bookings);
  } catch (error) {
    console.error('Get user bookings error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Get all bookings (admin only)
export const getAllBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({})
      .populate('car', 'brand model')
      .populate('user', 'name email')
      .sort({ createdAt: -1 });

    res.json(bookings);
  } catch (error) {
    console.error('Get all bookings error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Get booking by ID
export const getBookingById = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id)
      .populate('car')
      .populate('user', 'name email');

    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }

    // Check if user is owner or admin
    if (booking.user._id.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Not authorized' });
    }

    res.json(booking);
  } catch (error) {
    console.error('Get booking error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Update booking (user can update payment info, admin can update status)
export const updateBooking = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);

    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }

    // Check if user is owner or admin
    if (booking.user._id.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Not authorized' });
    }

    // Allow users to update payment information
    if (req.user.role !== 'admin') {
      // Only allow updating payment-related fields for regular users
      const allowedUpdates = ['paymentStatus', 'paymentMethod', 'transactionId'];
      allowedUpdates.forEach(update => {
        if (req.body[update] !== undefined) {
          booking[update] = req.body[update];
        }
      });
    } else {
      // Admins can update all fields
      Object.keys(req.body).forEach(key => {
        booking[key] = req.body[key];
      });
    }

    const updatedBooking = await booking.save();

    // Populate car and user details
    await updatedBooking.populate('car', 'brand model');
    await updatedBooking.populate('user', 'name email');

    res.json(updatedBooking);
  } catch (error) {
    console.error('Update booking error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Update booking status (admin only)
export const updateBookingStatus = async (req, res) => {
  try {
    const { status } = req.body;

    const booking = await Booking.findById(req.params.id);

    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }

    booking.status = status;
    const updatedBooking = await booking.save();

    // Populate car and user details
    await updatedBooking.populate('car', 'brand model');
    await updatedBooking.populate('user', 'name email');

    res.json(updatedBooking);
  } catch (error) {
    console.error('Update booking status error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Cancel booking
export const cancelBooking = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);

    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }

    // Check if user is owner or admin
    if (booking.user._id.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Not authorized' });
    }

    // Check if booking can be cancelled (not already cancelled or completed)
    if (booking.status === 'cancelled' || booking.status === 'completed') {
      return res.status(400).json({ message: 'Booking cannot be cancelled' });
    }

    booking.status = 'cancelled';
    await booking.save();

    res.json({ message: 'Booking cancelled successfully' });
  } catch (error) {
    console.error('Cancel booking error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Delete booking (admin only)
export const deleteBooking = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);

    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }

    await booking.remove();
    res.json({ message: 'Booking removed' });
  } catch (error) {
    console.error('Delete booking error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Generate receipt PDF
export const generateReceipt = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id)
      .populate('car')
      .populate('user', 'name email');

    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }

    // Check if user is owner or admin
    if (booking.user._id.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Not authorized' });
    }

    // Generate PDF receipt
    const pdfBuffer = await generateReceiptPDF(booking, booking.car, booking.user);
    
    // Set headers for PDF download
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', `attachment; filename=receipt-${booking._id}.pdf`);
    
    // Send PDF buffer
    res.send(pdfBuffer);
  } catch (error) {
    console.error('Generate receipt error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};