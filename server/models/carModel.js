import { pool } from '../config/db.js';
import path from 'path';
import fs from 'fs';

const getAllCars = async () => {
    const [rows] = await pool.query('SELECT listingid, type, title, description, CAST(value AS DECIMAL(10,2)) AS value, location, imgUrl, imgUrl2 FROM cars where isactive = 1');
    return rows;
    //console.log(rows);
}
//Get Car By ID Function
const getCarsByID = async (id) => {
    const [rows] = await pool.query(`SELECT listingid, bin_to_uuid(userid) AS userid, type, title, description, CAST(value AS DECIMAL(10,2)) AS value, location, imgUrl, imgUrl2, bin_to_uuid(soldtoid) AS  soldtoid FROM cars WHERE listingid = ?`, [id]);
    const row = rows[0];
    return row;
}

const updateCar = async (type, title, description, value, location, imgUrl, imgUrl2, idcars) => {
//If user didn't select a new image, we will not update the imgUrls in the database and keep the current ones for the listing.

if(imgUrl === undefined){//(imgUrl === null || imgUrl === undefined || imgUrl === ''){
    const [result] = await pool.query(`UPDATE cars SET type= ?, title = ?, description = ?, value = ?, location = ? WHERE listingid = ?`, [type, title, description, value, location, idcars]);
    return result;
}
else if (imgUrl !== undefined && imgUrl2 === undefined){ 
    //User selected one new image, so update imgUrl in the database and delete the old image from the server.
//Get current imgUrl for the listing to delete the old image from the server after the update
    const [rows] = await pool.query(`SELECT imgUrl FROM cars WHERE listingid = ?`, [idcars]);
    const currentImgUrl = rows[0].imgUrl;
    //Delete old image from the server
    if(currentImgUrl){
        const __dirname = path.dirname(new URL(import.meta.url).pathname);
        const imgPath = path.join(__dirname,'../routes', currentImgUrl);
        fs.unlink(imgPath, (err) => {
            if (err) {
                console.error('Error deleting old image:', err);
            } else {
                console.log('Old image deleted successfully');
            }
        });
    }
    const [result] = await pool.query(`UPDATE cars SET type= ?, title = ?, description = ?, value = ?, location = ?, imgUrl = ? WHERE listingid = ?`, [type, title, description, value, location, imgUrl, idcars]);
    return result;
    //console.log(result);
    }
    else{
        //User selected two new images, so update both imgUrl and imgUrl2 in the database and delete the old images from the server.
        //Get current imgUrls for the listing to delete the old images from the server after the update
        const [rows] = await pool.query(`SELECT imgUrl, imgUrl2 FROM cars WHERE listingid = ?`, [idcars]);
        const currentImgUrl = rows[0].imgUrl;
        const currentImgUrl2 = rows[0].imgUrl2;
        //Delete old images from the server
        if(currentImgUrl){
            const __dirname = path.dirname(new URL(import.meta.url).pathname);
            const imgPath = path.join(__dirname,'../routes', currentImgUrl);
            fs.unlink(imgPath, (err) => {
                if (err) {
                    console.error('Error deleting old image1:', err);
                } else {
                    console.log('Old image1 deleted successfully');
                }
            });
        }
        if(currentImgUrl2){
            const __dirname = path.dirname(new URL(import.meta.url).pathname);
            const imgPath2 = path.join(__dirname,'../routes', currentImgUrl2);  
            fs.unlink(imgPath2, (err) => {
                if (err) {
                    console.error('Error deleting old image2:', err);
                } else {
                    console.log('Old image2 deleted successfully');
                }
            });
        }
        const [result] = await pool.query(`UPDATE cars SET type= ?, title = ?, description = ?, value = ?, location = ?, imgUrl = ?, imgUrl2 = ? WHERE listingid = ?`, [type, title, description, value, location, imgUrl, imgUrl2, idcars]);
        return result;
    }
}

//Get max ID for new car listing img names
const getMaxID = async () => {
    const [rows] = await pool.query(`SELECT MAX(listingid) AS maxID FROM cars`);
    const maxID = rows[0].maxID || 0; // Handle case where there are no listings
    //console.log(maxID);
    return maxID;
    
};
/* WORKS FOR SINGLE UPLOAD *//*
const addCar = async (userid, type, title, description, value, location, imgUrl) => {
    //console.log('Adding car with userId:', userid);
    const [result] = await pool.query(`INSERT INTO cars (userid, type, title, description, value, location, imgUrl) VALUES (uuid_to_bin(?), ?, ?, ?, ?, ?, ?)`, [userid, type, title, description, value, location, imgUrl]);
    return result;
    //console.log(result);
}*/

/* MULTIPLE IMAGE UPLOAD */
const addCar = async (userid, type, title, description, value, location, imgUrl, imgUrl2) => {
    const [result] = await pool.query(`INSERT INTO cars (userid, type, title, description, value, location, imgUrl, imgUrl2, isactive) VALUES (uuid_to_bin(?), ?, ?, ?, ?, ?, ?, ?, 1)`, [userid, type, title, description, value, location, imgUrl, imgUrl2]);
    return result;
}


const deleteCar = async (listingid) => {
    
const [rows] = await pool.query(`SELECT imgUrl, imgUrl2 FROM cars WHERE listingid = ?`, [listingid]);
        const currentImgUrl = rows[0].imgUrl;
        const currentImgUrl2 = rows[0].imgUrl2;
        //Delete old images from the server
        if(currentImgUrl){
            const __dirname = path.dirname(new URL(import.meta.url).pathname);
            const imgPath = path.join(__dirname,'../routes', currentImgUrl);
            fs.unlink(imgPath, (err) => {
                if (err) {
                    console.error('Error deleting old image1:', err);
                } else {
                    console.log('Old image1 deleted successfully');
                }
            });
        }
        if(currentImgUrl2){
            const __dirname = path.dirname(new URL(import.meta.url).pathname);
            const imgPath2 = path.join(__dirname,'../routes', currentImgUrl2);  
            fs.unlink(imgPath2, (err) => {
                if (err) {
                    console.error('Error deleting image2:', err);
                } else {
                    console.log('Old image2 deleted successfully');
                }
            });
        }

    const [result] = await pool.query(`DELETE FROM cars WHERE listingid = ?`, [listingid]);
    return result;
}

const buyNow = async (buyerid, listingid ) => {
    const [result] = await pool.query(`UPDATE cars SET isactive = 0, soldtoid = uuid_to_bin(?) WHERE listingid = ?`, [buyerid, listingid]);
    return result;
}

const getCartItems = async (userId) => {
    const [rows] = await pool.query(`SELECT listingid, type, title, CAST(value AS DECIMAL(10,2)) AS value FROM cars WHERE soldtoid = uuid_to_bin(?) and isactive = 1`, [userId]);
    return rows;
}

const addCartItem = async (userId, listingId) => {
    const [result] = await pool.query(`UPDATE cars SET soldtoid = uuid_to_bin(?) WHERE listingid = ?`, [userId, listingId]);
    return result;
}

const removeCartItem = async (userId, listingId) => {
    const [result] = await pool.query(`UPDATE cars SET soldtoid = null WHERE soldtoid = uuid_to_bin(?) AND listingid = ?`, [userId, listingId]);
    return result;
}

export {getAllCars, getCarsByID, updateCar, addCar, deleteCar, getMaxID, buyNow, getCartItems, addCartItem, removeCartItem};