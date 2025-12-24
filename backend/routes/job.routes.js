import express from 'express';
import {
  getAllJobs,
  getJobById,
  createJob,
  updateJob,
  deleteJob,
  submitApplication,
  getApplicationsByJob,
  getApplicationById,
  updateApplicationStatus
} from '../controllers/job.controller.js';
import { protect, admin } from '../middleware/auth.middleware.js';
import { upload } from '../middleware/upload.middleware.js';

const router = express.Router();

// Public routes
// GET /api/jobs - Get all active jobs
router.get('/', getAllJobs);

// GET /api/jobs/:id - Get job by ID
router.get('/:id', getJobById);

// POST /api/jobs/:id/apply - Submit job application
router.post('/:id/apply', upload.single('resume'), submitApplication);

// Admin routes
// POST /api/jobs - Create a new job
router.post('/', protect, admin, createJob);

// PUT /api/jobs/:id - Update a job
router.put('/:id', protect, admin, updateJob);

// DELETE /api/jobs/:id - Delete a job
router.delete('/:id', protect, admin, deleteJob);

// GET /api/jobs/:jobId/applications - Get all applications for a job
router.get('/:jobId/applications', protect, admin, getApplicationsByJob);

// GET /api/jobs/applications/:id - Get application by ID
router.get('/applications/:id', protect, admin, getApplicationById);

// PUT /api/jobs/applications/:id/status - Update application status
router.put('/applications/:id/status', protect, admin, updateApplicationStatus);

export default router;