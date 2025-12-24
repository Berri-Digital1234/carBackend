/* eslint-env node */
/**
 * Upload Utility Functions
 * Helper functions for file upload handling
 */

import multer from 'multer';
import path from 'path';
import { fileURLToPath } from 'url';
import { dirname } from 'path';

// Get the directory name
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Configure disk storage for local file uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    // Define upload directory
    const uploadDir = path.join(__dirname, '..', 'uploads');
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    // Generate unique filename
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    const ext = path.extname(file.originalname);
    cb(null, file.fieldname + '-' + uniqueSuffix + ext);
  }
});

// File filter for image uploads
const imageFileFilter = (req, file, cb) => {
  // Accept images only
  if (!file.originalname.match(/\.(jpg|jpeg|png|gif)$/)) {
    return cb(new Error('Only image files are allowed!'), false);
  }
  cb(null, true);
};

// File filter for document uploads
const documentFileFilter = (req, file, cb) => {
  // Accept documents only
  if (!file.originalname.match(/\.(pdf|doc|docx)$/)) {
    return cb(new Error('Only PDF and Word documents are allowed!'), false);
  }
  cb(null, true);
};

// Multer upload configurations
export const uploadImage = multer({
  storage: storage,
  fileFilter: imageFileFilter,
  limits: {
    fileSize: 1024 * 1024 * 5 // 5MB limit
  }
});

export const uploadDocument = multer({
  storage: storage,
  fileFilter: documentFileFilter,
  limits: {
    fileSize: 1024 * 1024 * 10 // 10MB limit
  }
});

// Get file URL for uploaded files
export const getFileUrl = (filename) => {
  return `/uploads/${filename}`;
};

// Delete uploaded file
export const deleteUploadedFile = (filename) => {
  const fs = require('fs');
  const filePath = path.join(__dirname, '..', 'uploads', filename);
  
  return new Promise((resolve, reject) => {
    fs.unlink(filePath, (err) => {
      if (err) {
        reject(err);
      } else {
        resolve();
      }
    });
  });
};

export default {
  uploadImage,
  uploadDocument,
  getFileUrl,
  deleteUploadedFile
};