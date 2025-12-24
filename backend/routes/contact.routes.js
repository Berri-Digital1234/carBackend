import express from 'express';
import {
  submitContactForm,
  getAllContacts,
  getContactById,
  updateContactStatus,
  deleteContact
} from '../controllers/contact.controller.js';
import { protect, admin } from '../middleware/auth.middleware.js';

const router = express.Router();

// POST /api/contact - Submit contact form (public)
router.post('/', submitContactForm);

// Admin routes
router.route('/')
  .get(protect, admin, getAllContacts);

router.route('/:id')
  .get(protect, admin, getContactById)
  .put(protect, admin, updateContactStatus)
  .delete(protect, admin, deleteContact);

export default router;