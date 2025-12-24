/* eslint-env node */
import { v2 as cloudinary } from 'cloudinary';
import multer from 'multer';
import { CloudinaryStorage } from 'multer-storage-cloudinary';
import dotenv from 'dotenv';
import streamifier from 'streamifier';

dotenv.config();

// Configure Cloudinary
cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME || process.env.CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY || process.env.CLOUD_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET || process.env.CLOUD_API_SECRET
});

// ==================== STORAGE CONFIGURATIONS ====================

// 1. Car Images Storage - High quality with watermark
const carImageStorage = new CloudinaryStorage({
    cloudinary: cloudinary,
    params: {
        folder: 'car_rental/vehicles',
        allowed_formats: ['jpg', 'png', 'jpeg', 'webp'],
        transformation: [
            { width: 1200, height: 800, crop: 'fill', quality: 'auto:best' },
            { overlay: 'text:Arial_30_bold:CarHub', gravity: 'south_east', x: 20, y: 20, opacity: 30 }
        ],
        format: 'webp'
    }
});

// 2. Car Thumbnails Storage - Smaller optimized images
const carThumbnailStorage = new CloudinaryStorage({
    cloudinary: cloudinary,
    params: {
        folder: 'car_rental/thumbnails',
        allowed_formats: ['jpg', 'png', 'jpeg', 'webp'],
        transformation: [
            { width: 400, height: 300, crop: 'fill', quality: 'auto:good' }
        ],
        format: 'webp'
    }
});

// 3. Profile Pictures Storage
const profilePictureStorage = new CloudinaryStorage({
    cloudinary: cloudinary,
    params: {
        folder: 'car_rental/profiles',
        allowed_formats: ['jpg', 'png', 'jpeg'],
        transformation: [
            { width: 400, height: 400, crop: 'fill', gravity: 'face', quality: 'auto:good' }
        ],
        format: 'jpg'
    }
});

// 4. Documents Storage (Driver's License, etc.)
const documentStorage = new CloudinaryStorage({
    cloudinary: cloudinary,
    params: {
        folder: 'car_rental/documents',
        allowed_formats: ['jpg', 'png', 'jpeg', 'pdf'],
        resource_type: 'auto',
        transformation: [
            { quality: 'auto:best' }
        ]
    }
});

// 5. General Storage - For other uploads
const generalStorage = new CloudinaryStorage({
    cloudinary: cloudinary,
    params: {
        folder: 'car_rental/general',
        allowed_formats: ['jpg', 'png', 'jpeg', 'gif', 'webp'],
        transformation: [
            { width: 800, height: 600, crop: 'limit', quality: 'auto:good' }
        ]
    }
});

// ==================== FILE FILTERS ====================

// Image file filter
const imageFileFilter = (req, file, cb) => {
    if (file.mimetype.startsWith('image/')) {
        cb(null, true);
    } else {
        cb(new Error('Only image files are allowed!'), false);
    }
};

// Document file filter
const documentFileFilter = (req, file, cb) => {
    const allowedTypes = ['image/jpeg', 'image/png', 'image/jpg', 'application/pdf'];
    if (allowedTypes.includes(file.mimetype)) {
        cb(null, true);
    } else {
        cb(new Error('Only images and PDF files are allowed for documents!'), false);
    }
};

// ==================== UPLOAD MIDDLEWARE ====================

// Car image upload (single or multiple)
export const uploadCarImage = multer({
    storage: carImageStorage,
    fileFilter: imageFileFilter,
    limits: {
        fileSize: 1024 * 1024 * 10 // 10MB limit for car images
    }
});

// Car thumbnail upload
export const uploadCarThumbnail = multer({
    storage: carThumbnailStorage,
    fileFilter: imageFileFilter,
    limits: {
        fileSize: 1024 * 1024 * 5 // 5MB limit for thumbnails
    }
});

// Profile picture upload
export const uploadProfilePicture = multer({
    storage: profilePictureStorage,
    fileFilter: imageFileFilter,
    limits: {
        fileSize: 1024 * 1024 * 3 // 3MB limit for profile pictures
    }
});

// Document upload
export const uploadDocument = multer({
    storage: documentStorage,
    fileFilter: documentFileFilter,
    limits: {
        fileSize: 1024 * 1024 * 5 // 5MB limit for documents
    }
});

// General upload
export const uploadGeneral = multer({
    storage: generalStorage,
    fileFilter: imageFileFilter,
    limits: {
        fileSize: 1024 * 1024 * 5 // 5MB limit
    }
});

// ==================== UTILITY FUNCTIONS ====================

// Upload from buffer (for memory storage)
export const uploadToCloudinary = (buffer, folder = 'car_rental/general', options = {}) => {
    return new Promise((resolve, reject) => {
        const uploadStream = cloudinary.uploader.upload_stream(
            {
                folder: folder,
                resource_type: 'auto',
                quality: 'auto:good',
                ...options
            },
            (error, result) => {
                if (error) {
                    reject(error);
                } else {
                    resolve(result);
                }
            }
        );

        streamifier.createReadStream(buffer).pipe(uploadStream);
    });
};

// Delete image from Cloudinary
export const deleteFromCloudinary = async (publicId) => {
    try {
        const result = await cloudinary.uploader.destroy(publicId);
        return result;
    } catch (error) {
        throw new Error(`Failed to delete image: ${error.message}`);
    }
};

// Delete multiple images
export const deleteMultipleFromCloudinary = async (publicIds) => {
    try {
        const result = await cloudinary.api.delete_resources(publicIds);
        return result;
    } catch (error) {
        throw new Error(`Failed to delete images: ${error.message}`);
    }
};

// Get optimized image URL
export const getOptimizedImageUrl = (publicId, options = {}) => {
    return cloudinary.url(publicId, {
        quality: 'auto:good',
        fetch_format: 'auto',
        ...options
    });
};

// Upload multiple car images with different transformations
export const uploadMultipleCarImages = async (files) => {
    const uploadPromises = files.map(file => {
        return new Promise((resolve, reject) => {
            const uploadStream = cloudinary.uploader.upload_stream(
                {
                    folder: 'car_rental/vehicles',
                    transformation: [
                        { width: 1200, height: 800, crop: 'fill', quality: 'auto:best' }
                    ],
                    format: 'webp'
                },
                (error, result) => {
                    if (error) reject(error);
                    else resolve(result);
                }
            );
            streamifier.createReadStream(file.buffer).pipe(uploadStream);
        });
    });

    return Promise.all(uploadPromises);
};

// ==================== ERROR HANDLING MIDDLEWARE ====================

export const handleUploadError = (err, req, res, next) => {
    if (err instanceof multer.MulterError) {
        if (err.code === 'LIMIT_FILE_SIZE') {
            return res.status(400).json({
                success: false,
                message: 'File size is too large. Maximum size is 10MB for car images.'
            });
        }
        if (err.code === 'LIMIT_FILE_COUNT') {
            return res.status(400).json({
                success: false,
                message: 'Too many files. Maximum allowed is 10 images per upload.'
            });
        }
        return res.status(400).json({
            success: false,
            message: `Upload error: ${err.message}`
        });
    }

    if (err) {
        return res.status(400).json({
            success: false,
            message: err.message || 'File upload failed'
        });
    }

    next();
};

// Export cloudinary instance
export { cloudinary };

// Default export for backward compatibility
export default {
    cloudinary,
    uploadCarImage,
    uploadCarThumbnail,
    uploadProfilePicture,
    uploadDocument,
    uploadGeneral,
    uploadToCloudinary,
    deleteFromCloudinary,
    deleteMultipleFromCloudinary,
    getOptimizedImageUrl,
    uploadMultipleCarImages,
    handleUploadError
};