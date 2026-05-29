import express from 'express';
import { reqAllCars, reqCarByID, reqUpdateCar, reqAddCar, reqMaxID, reqDeleteCar, reqBuyNow, reqCartItems, reqAddCartItem, reqRemoveCartItem } from '../controllers/carController.js';
import multer from 'multer';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
//import upload from '../middleware/imgUploading.js'; 

export const carsRouter = express.Router();
carsRouter.get('/cars', reqAllCars);
carsRouter.get('/cars/:id', reqCarByID);
carsRouter.get('/cars/MaxID', reqMaxID);
carsRouter.get('/cars/cart/:userId', reqCartItems);
carsRouter.put('/cars/:id', reqUpdateCar);
carsRouter.put('/cars/:buyerid/buy/:id', reqBuyNow);
carsRouter.put('/cars/:userid/addtocart/:id', reqAddCartItem);
carsRouter.put('/cars/:userid/removefromcart/:id', reqRemoveCartItem);
carsRouter.post('/cars', reqAddCar);
carsRouter.delete('/cars/:id', reqDeleteCar);


// Create upload middleware with configurations.
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const upload = multer({
  storage: multer.diskStorage({
    //Configure multer storage
    destination: (req, file, cb) => {
    const uploadDir = path.join(__dirname, 'uploads/');
    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir);
    }
    cb(null, uploadDir);
    },
    filename: (req, file, cb) => {
      const uniqueName = 'Car_' + Date.now();
    cb(null, uniqueName + path.extname(file.originalname));
    },
  }),
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    const allowed = ['image/jpeg', 'image/png'];
    if (allowed.includes(file.mimetype)) {
        console.log('File mime type valid: ' + file.mimetype);
      cb(null, true);
    } else {
      cb(new Error('Invalid file type'), false);
    }
  },
});
//Multiple image upload endpoint
    carsRouter.post('/upload', upload.array('images', 2), (req, res) => {

    if (!req.files || req.files.length === 0) {
      return res.status(400).json({ error: 'No file provided' });
    }
const imgUrls = req.files.map(file => `/uploads/${file.filename}`);
    res.json({
      message: 'Upload successful',
              imgUrls: imgUrls
    });
  });


/* WORKS FOR SINGLE IMAGE UPLOAD *//*
carsRouter.post('/upload', (req, res) => {
  // Call the upload middleware manually to handle errors within the route  
    upload.single('image')(req, res, (err) => {
        if (err instanceof multer.MulterError) {
            // A Multer-specific error occurred
            return res.status(400).json({
                message: `Multer error: ${err.code}`,
                error: err.message
            });
        } else if (err) {
            // A custom error from fileFilter or other general error
            return res.status(400).json({
                message: 'An error occurred during file upload',
                error: err.message
            });
        }
        // If no file was uploaded despite no error (e.g. user submitted form without file)
        if (!req.file) {
            return res.status(400).json({ message: 'No file uploaded' });
        }
        // Everything is fine
        const imageUrl = `/uploads/${req.file.filename}`;
        res.status(200).json({
            message: 'File uploaded successfully',
            file: req.file.filename,
            filePath: imageUrl
        });
    });
});
*/
//carsRouter.get('/cars/:userId/numListings', reqUserNumListings);

/*** Endpoint to handle multiple image uploads ***/
/*
carsRouter.post('/upload', 
    //(req, res) => {
  // Call the upload middleware manually to handle errors within the route  
    upload.array('images', 2),(req, res, err) => {
        if (err instanceof multer.MulterError) {
            // A Multer-specific error occurred
            // Multer-specific errors
      switch (err.code) {
        case 'LIMIT_FILE_SIZE':
          return res.status(400).json({
            error: 'File too large',
            message: 'Maximum file size is 5MB',
          });
        case 'LIMIT_FILE_COUNT':
          return res.status(400).json({
            error: 'Too many files',
            message: 'Maximum 5 files allowed',
          });
        case 'LIMIT_UNEXPECTED_FILE':
          return res.status(400).json({
            error: 'Unexpected field',
            message: `Unexpected file field: ${err.field}`,
          });
        default:
          return res.status(400).json({
            error: 'Upload error',
            message: err.message,
          });
      }
    } else if (err) {
      // Custom errors (like file type validation)
      return res.status(400).json({
        error: 'Validation error',
        message: err.message,
      });
    }

    // No error, continue to route handler
    if (!req.file) {
      return res.status(400).json({ error: 'No file provided' });
    }

    res.json({
      message: 'Upload successful',
      file: req.file.filename,
    });
  });
*/