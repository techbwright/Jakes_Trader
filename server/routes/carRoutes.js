import express from 'express';
import { getAllCars, getCarsByID, updateCar, addCar, deleteCar} from '../models/carModel.js';
import { reqAllCars, reqCarByID, reqUpdateCar, reqAddCar, reqMaxID, reqDeleteCar, uploadImage } from '../controllers/carController.js'; 
import multer from 'multer';
import upload from '../middleware/imgUploading.js'; 
//import { getAllCars, getCarsByID, updateCar, addCar, deleteCar} from '../MySQL_DB.js';

export const carsRouter = express.Router();
carsRouter.get('/cars', reqAllCars);
carsRouter.get('/cars/:id', reqCarByID);
carsRouter.put('/cars/:id', reqUpdateCar);
carsRouter.post('/cars', reqAddCar);
carsRouter.get('/cars/MaxID', reqMaxID);
carsRouter.delete('/cars/:id', reqDeleteCar);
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

//carsRouter.get('/cars/:userId/numListings', reqUserNumListings);