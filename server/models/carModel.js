import { pool } from '../config/db.js';

const getAllCars = async () => {
    const [rows] = await pool.query('SELECT listingid, type, title, description, CAST(value AS DECIMAL(10,2)) AS value, location, imgUrl FROM cars');
    return rows;
    //console.log(rows);
}
//Get Car By ID Function
const getCarsByID = async (id) => {
    const [rows] = await pool.query(`SELECT listingid, type, title, description, CAST(value AS DECIMAL(10,2)) AS value, location, imgUrl FROM cars WHERE listingid = ?`, [id]);
    const row = rows[0];
    return row;
}

const updateCar = async (type, title, description, value, location, imgUrl, idcars) => {
    const [result] = await pool.query(`UPDATE cars SET type= ?, title = ?, description = ?, value = ?, location = ?, imgUrl = ? WHERE listingid = ?`, [type, title, description, value, location, imgUrl, idcars]);
    return result;
    //console.log(result);
}

//Get max ID for new car listing img names
const getMaxID = async () => {
    const [rows] = await pool.query(`SELECT MAX(listingid) AS maxID FROM cars`);
    const maxID = rows[0].maxID || 0; // Handle case where there are no listings
    //console.log(maxID);
    return maxID;
    
};

const addCar = async (userid, type, title, description, value, location, imgUrl) => {
    //console.log('Adding car with userId:', userid);
    const [result] = await pool.query(`INSERT INTO cars (userid, type, title, description, value, location, imgUrl) VALUES (uuid_to_bin(?), ?, ?, ?, ?, ?, ?)`, [userid, type, title, description, value, location, imgUrl]);
    return result;
    //console.log(result);
}

const deleteCar = async (listingid) => {
    const [result] = await pool.query(`DELETE FROM cars WHERE listingid = ?`, [listingid]);
    return result;
    //console.log(result);
}


export {getAllCars, getCarsByID, updateCar, addCar, deleteCar, getMaxID};