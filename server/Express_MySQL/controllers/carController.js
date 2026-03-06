import express from 'express';
import upload from '../middleware/imgUploading.js';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import { getAllCars, getCarsByID, updateCar, addCar, deleteCar, getMaxID} from '../models/carModel.js';
const app = express();

//Get all cars
export const reqAllCars = async (req, res) => {
    try {
        const cars =  await getAllCars();
        //console.dir(cars);
        res.json(cars);
    } catch (error) {
        console.error('Error fetching cars:', error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
};

//Get car by ID
export const reqCarByID = async (req, res) => {
    const carID = req.params.id;
    try {
        const car = await getCarsByID(carID);
       // console.dir(car);
        res.json(car);
    } catch (error) {
        console.error('Error fetching car by ID:', error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
};

//Update car with ID
export const reqUpdateCar = async (req, res) => {
    const carID = parseInt(req.params.id);
    //const value = parseFloat(req.body.value.replace(/[$,]/g, ""));
    const { type, title, description, value, location} = req.body;
    try {
        const result = await updateCar(type, title, description, parseFloat(req.body.value.replace(/[$,]/g, "")), location, carID);
        //console.dir(result);
        res.json({ message: 'Car updated successfully' });
    } catch (error) {
        console.error('Error updating car:', error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
};
//Get max ID for new car listing img names
export const reqMaxID = async (req, res) => {
    try {
        const maxID = await getMaxID();
        res.json({ maxID: maxID });
        res.status(200).json({ maxID: maxID });
    } catch (error) {
        console.error('Error fetching max ID:', error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
    //return maxID;
};

/***  Image uploading section ***/
export const uploadImage = async (req, res) => {
    try{
       // express.post('/upload', upload.single('image'), (req, res) => {
if (!req.file) {
    console.log('No file uploaded. carController 60');
    return res.status(400).send('No file uploaded.');
  }
  // Access file information from req.file
  //console.log('File details:', req.file); 
  const imageUrl = `/uploads/${req.file.filename}`;
  
  // Here you can save the image path to your database or perform other actions
  res.status(200).json({
    message: 'Image uploaded successfully!',
    filePath: imageUrl,
    fileInfo: req.file
  });
    
}
  catch (error) {
        console.error('Error uploading image:', error);
        res.status(500).json({ error: 'Internal Server Error' });
};
};


/*
// Serve static files from the uploads directory

app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Endpoint to handle image uploads
app.post('/upload', upload.single('image'), (req, res) => {
  if (!req.file) {
    console.log('No files where uploaded.');
    return res.status(400).send('No files where uploaded.');
    
  }
  res.status(201).send('Image uploaded successfully.');
  //res.send(JSON.stringify({ imageUrl: `/uploads/${req.file.filename}` }));
  console.log('Upload successful, file saved as:', req.file.filename);
});
*/
/*** End Image Upload Section ***/


export const reqAddCar = async (req, res) => {
    const { userid, type, title, description, value, location} = req.body;
    //console.log('reqAddCar userid:', userid);
    try {
        const result = await addCar(userid, type, title, description, parseFloat(req.body.value.replace(/[$,]/g, "")), location);
        
  
    

        res.json({ id: result.insertId });
 

    } 
    catch (error) {
        console.error('Error adding car:', error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
};

export const reqDeleteCar = async (req, res) => {
    const carID = req.params.id;
    try {
        const result = await deleteCar(carID);
        //console.dir(result);
        res.json({ message: 'Car deleted successfully' });
    } catch (error) {
        console.error('Error deleting car:', error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
};

