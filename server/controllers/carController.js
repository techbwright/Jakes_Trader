import express from 'express';
import upload from '../middleware/imgUploading.js';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import { getAllCars, getCarsByID, updateCar, addCar, deleteCar, getMaxID, buyNow, getCartItems, addCartItem, removeCartItem} from '../models/carModel.js';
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
    const { type, title, description, value, location, imgUrl, imgUrl2 } = req.body;
    try {
        const result = await updateCar(type, title, description, parseFloat(req.body.value.replace(/[$,]/g, "")), location, imgUrl, imgUrl2, carID);
        res.status(200).json({ message: 'Car updated successfully' });
        //return result;
    } catch (error) {
        console.error('Error updating car:', error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
    
};
//Get max ID 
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

export const reqAddCar = async (req, res) => {
    const { userid, type, title, description, value, location, imgUrl, imgUrl2 } = req.body;
    //console.log('reqAddCar userid:', userid);
    try {
        const result = await addCar(userid, type, title, description, parseFloat(req.body.value.replace(/[$,]/g, "")), location, imgUrl, imgUrl2);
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

export const reqBuyNow = async (req, res) => {
    const  buyerid  = req.params.buyerid;
    const listingid = req.params.id;
    console.dir('Listing ID:' + parseInt(listingid));
    
    try {
        const result = await buyNow(buyerid, listingid);
        res.status(200).json({ message: 'Car purchased successfully' });
        console.log('Controller: Car purchased');
    } catch (error) {
        console.error('Error purchasing car:', error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
};

export const reqCartItems = async (req, res) => {
    const userId = req.params.userId;
    
    try {
       const cartItems = await getCartItems(userId);
        res.status(200).json(cartItems);
    } catch (error) {
        console.error('Error fetching cart items:', error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
};

export const reqAddCartItem = async (req, res) => {
    const userId = req.params.userid;
    const listingId = req.params.id;
    
    try {
        const result = await addCartItem(userId, listingId);
        res.status(200).json({ message: 'Car added to cart successfully' });
    } catch (error) {
        console.error('Error adding car to cart:', error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
};

export const reqRemoveCartItem = async (req, res) => {
    const userId = req.params.userid;
    //console.dir('User ID:' + userId);
    const listingId = req.params.id;
    //console.dir('Listing ID:' + listingId);
    
    try {
        const result = await removeCartItem(userId, listingId);
        res.status(200).json({ message: 'Car removed from cart successfully' });
    } catch (error) {
        console.error('Error removing car from cart:', error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
};
