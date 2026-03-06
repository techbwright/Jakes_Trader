import express from 'express';
import { getAllCars, getCarsByID, updateCar, addCar, deleteCar} from '../models/carModel.js';
import { reqAllCars, reqCarByID, reqUpdateCar, reqAddCar, reqMaxID, reqDeleteCar, uploadImage } from '../controllers/carController.js';  
import upload from '../middleware/imgUploading.js'; 
//import { getAllCars, getCarsByID, updateCar, addCar, deleteCar} from '../MySQL_DB.js';

export const carsRouter = express.Router();
carsRouter.get('/cars', reqAllCars);
carsRouter.get('/cars/:id', reqCarByID);
carsRouter.put('/cars/:id', reqUpdateCar);
carsRouter.post('/cars', reqAddCar);
carsRouter.get('/cars/MaxID', reqMaxID);
carsRouter.delete('/cars/:id', reqDeleteCar);
//carsRouter.post('/upload', uploadImage);
carsRouter.post('/upload', upload.single('image'), uploadImage);


//carsRouter.get('/cars/:userId/numListings', reqUserNumListings);

/*
carsRouter.get('/cars',  async (req, res) => {
    try {
        const cars =  await getAllCars();
        //console.dir(cars);
        res.json(cars);
    } catch (error) {
        console.error('Error fetching cars:', error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
});
*/

/*
carsRouter.get('/cars/:id', async (req, res) => {
    const carID = req.params.id;
    try {
        const car = await getCarsByID(carID);
       // console.dir(car);
        res.json(car);
    } catch (error) {
        console.error('Error fetching car by ID:', error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
});
  */

/*
carsRouter.put('/cars/:id', async (req, res) => {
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
});
*/

/*
carsRouter.post('/cars', async (req, res) => {
    const { type, title, description, value, location} = req.body;
    try {
        const result = await addCar(type, title, description, parseFloat(req.body.value.replace(/[$,]/g, "")), location);
        //console.dir(result);
        //res.json({ message: 'Car added successfully' });
        res.json({ id: result.insertId });
    } catch (error) {
        console.error('Error adding car:', error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
});*/

/*
carsRouter.delete('/cars/:id', async (req, res) => {
    const carID = req.params.id;
    try {
        const result = await deleteCar(carID);
        //console.dir(result);
        res.json({ message: 'Car deleted successfully' });
    } catch (error) {
        console.error('Error deleting car:', error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
});*/