import { pool } from '../config/db.js';

//*** New user creation ***/
const checkUserExists = async (username, email) => {
    const numResult = await pool.query(
        `SELECT COUNT(*) AS count FROM users WHERE username = ? OR email = ?`,[username, email]
    );
    //console.dir(numResult);
    return numResult;   
};

const createNewUser = async (username, email, hashedPassword, home_address, home_city, home_state, home_zip, home_country, shipping_address, shipping_city, shipping_state, shipping_zip, shipping_country) => {
    const [result] = await pool.query(
        `INSERT INTO users (userid, username, email, password, home_address, home_city, home_state, home_zip, home_country, shipping_address, shipping_city, shipping_state, shipping_zip, shipping_country) VALUES (uuid_to_bin(uuid()), ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [username, email, hashedPassword, home_address, home_city, home_state, home_zip, home_country, shipping_address, shipping_city, shipping_state, shipping_zip, shipping_country]
    );
    return result;
};

//*** User Login ***/
export const checkLoginUserNameExists = async (username) => {
    const numResult = await pool.query(
        `SELECT COUNT(*) AS count FROM users WHERE username = ?`,[username]
    );
    return numResult; 
};

//For user login if username found
const getLoginUserPswd  = async (username) => {
    const [rows] = await pool.query(
        `SELECT password FROM users WHERE username = ?`,[username]
    );
    return rows[0].password;
};

//If both the username and password combination match, get the rest of the user info for the token payload.
export const userTokenInfo = async (username) => {
    const [rows] = await pool.query(
        `SELECT bin_to_uuid(userid) AS userId, username, email FROM users WHERE username = ?`,[username]
    );
    //console.log('userTokenInfo rows:', rows);
    return rows;
};

//Get all users (for testing purposes only - should not be exposed in production).
const getAllUsers = async () => {
    const [rows] = await pool.query(
        'SELECT bin_to_uuid(userid) AS userId, username, email, password FROM users');
    return rows;
    //console.log(rows);
};
export {getAllUsers, checkUserExists, createNewUser, getLoginUserPswd}; 