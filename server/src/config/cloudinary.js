const cloudinary = require('cloudinary').v2;
const { CloudinaryStorage } = require('multer-storage-cloudinary');

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

// Project/skill images
const imageStorage = new CloudinaryStorage({
  cloudinary,
  params: {
    folder: 'yash-portfolio/images',
    allowed_formats: ['jpg', 'jpeg', 'png', 'webp'],
    resource_type: 'image',
  },
});

// Profile avatar photo
const avatarStorage = new CloudinaryStorage({
  cloudinary,
  params: {
    folder: 'yash-portfolio/avatars',
    allowed_formats: ['jpg', 'jpeg', 'png', 'webp'],
    resource_type: 'image',
  },
});

// Resumes / offer letters / certificates — pdf, doc, docx, or images.
// resource_type 'auto' lets Cloudinary store PDFs/Word docs as 'raw' and
// images as 'image' automatically.
const documentStorage = new CloudinaryStorage({
  cloudinary,
  params: {
    folder: 'yash-portfolio/documents',
    resource_type: 'auto',
  },
});

// Profile update form submits an avatar photo AND/OR a resume file together,
// each needing a different Cloudinary folder/resource_type.
const profileFilesStorage = new CloudinaryStorage({
  cloudinary,
  params: (req, file) => {
    if (file.fieldname === 'resume') {
      return { folder: 'yash-portfolio/documents', resource_type: 'auto' };
    }
    return { folder: 'yash-portfolio/avatars', resource_type: 'image' };
  },
});

module.exports = {
  cloudinary,
  imageStorage,
  avatarStorage,
  documentStorage,
  profileFilesStorage,
};
