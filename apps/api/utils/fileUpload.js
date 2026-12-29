const multer = require('multer');
const cloudinary = require('cloudinary').v2;
const { Readable } = require('stream');
const fs = require('fs');
const { MESSAGES } = require('../config/constants');
const ApiError = require('./ApiError');

// Cloudinary configuration
cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
});

// In-Memory Storage: eliminates disk I/O and stops leaking orphaned temp files
const storage = multer.memoryStorage();

// File filter to accept only valid images
const fileFilter = (req, file, cb) => {
    const allowedMimeTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp'];

    if (allowedMimeTypes.includes(file.mimetype)) {
        cb(null, true);
    } else {
        cb(new ApiError(400, MESSAGES.UPLOAD.INVALID_FILE_TYPE), false);
    }
};

// Multer upload configuration
const upload = multer({
    storage: storage,
    fileFilter: fileFilter,
    limits: {
        fileSize: 5 * 1024 * 1024, // 5MB limit
    },
});

/**
 * Upload a memory buffer directly to Cloudinary via stream
 * @param {Buffer} buffer - File buffer
 * @param {string} folder - Cloudinary folder name
 * @returns {Promise<string>} - Cloudinary secure URL
 */
const uploadBufferToCloudinary = (buffer, folder = 'luxus-properties') => {
    return new Promise((resolve, reject) => {
        const uploadStream = cloudinary.uploader.upload_stream(
            {
                folder,
                resource_type: 'auto',
            },
            (error, result) => {
                if (error) {
                    console.error('Cloudinary stream upload failed:', error);
                    return reject(new ApiError(500, MESSAGES.UPLOAD.FAILED));
                }
                resolve(result.secure_url);
            }
        );

        Readable.from(buffer).pipe(uploadStream);
    });
};

/**
 * Upload a file from path (fallback for legacy callers)
 * @param {string} filePath - Local file path
 * @param {string} folder - Cloudinary folder name
 * @returns {Promise<string>}
 */
const uploadToCloudinary = async (filePath, folder = 'luxus-properties') => {
    try {
        const result = await cloudinary.uploader.upload(filePath, {
            folder,
            resource_type: 'auto',
        });

        if (fs.existsSync(filePath)) {
            fs.unlinkSync(filePath);
        }

        return result.secure_url;
    } catch (error) {
        console.error('Cloudinary upload failed:', error);
        if (fs.existsSync(filePath)) {
            fs.unlinkSync(filePath);
        }
        throw new ApiError(500, MESSAGES.UPLOAD.FAILED);
    }
};

/**
 * Upload multiple files (supports both memory buffers and file paths)
 * @param {Array} files - Array of file objects
 * @param {string} folder - Cloudinary folder name
 * @returns {Promise<Array<string>>}
 */
const uploadMultipleToCloudinary = async (files, folder = 'luxus-properties') => {
    try {
        const uploadPromises = files.map((file) => {
            if (file.buffer) {
                return uploadBufferToCloudinary(file.buffer, folder);
            } else if (file.path) {
                return uploadToCloudinary(file.path, folder);
            }
            throw new ApiError(400, 'Unsupported file format');
        });

        return await Promise.all(uploadPromises);
    } catch (error) {
        if (error instanceof ApiError) throw error;
        throw new ApiError(500, MESSAGES.UPLOAD.FAILED);
    }
};

/**
 * Delete a file from Cloudinary
 * @param {string} publicId - Cloudinary public ID
 * @returns {Promise<void>}
 */
const deleteFromCloudinary = async (publicId) => {
    try {
        await cloudinary.uploader.destroy(publicId);
    } catch (error) {
        console.error('Cloudinary delete failed:', error);
        throw new ApiError(500, 'Failed to delete file from cloud storage');
    }
};

module.exports = {
    upload,
    uploadToCloudinary,
    uploadBufferToCloudinary,
    uploadMultipleToCloudinary,
    deleteFromCloudinary,
};
