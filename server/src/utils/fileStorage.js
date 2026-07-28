const { cloudinary } = require('../config/cloudinary');

const serverUrl = () => process.env.SERVER_URL || 'http://localhost:5000';

// After multer-storage-cloudinary uploads a file, it attaches the Cloudinary
// response onto req.file: `path` is the final secure_url (CDN link) and
// `filename` is the Cloudinary public_id (needed later to delete the file).
const buildFileMeta = (file) => ({
  url: file.path,
  publicId: file.filename,
  resourceType: file.resource_type || 'image',
});

const deleteStoredFile = async (publicId, resourceType = 'image') => {
  if (!publicId) return;
  try {
    await cloudinary.uploader.destroy(publicId, { resource_type: resourceType });
  } catch (error) {
    console.error(`Cloudinary delete failed for ${publicId}:`, error.message);
  }
};

module.exports = { buildFileMeta, deleteStoredFile, serverUrl };
