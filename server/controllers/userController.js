import express, { json } from 'express';
import bcrypt from 'bcryptjs'; //To hash passwords
import {getAllUsers, checkUserExists, createNewUser, checkLoginUserNameExists, getLoginUserPswd, userTokenInfo} from '../models/userModel.js';
import { generateToken, verifyToken } from '../middleware/generateToken.js';

//*** Create a new user ***/
export const registerUser = async (req, res) => {
    const {username, email, password, home_address, home_city, home_state, home_zip, home_country, shipping_address, shipping_city, shipping_state, shipping_zip, shipping_country} = req.body;
    //Check if user exists
    const [rows] = await checkUserExists(username, email);
    const count = rows[0].count;
      //console.log('count: ', count);  
    if (count > 0) {
        return res.status(400).json({ error: 'Username or email already exists' });
    }
    else {
//Hash password using bcryptjs - npm i bcryptjs
const salt = await bcrypt.genSalt(10);
const hashedPassword = await bcrypt.hash(password, salt);
try{
const result = await createNewUser(username, email, hashedPassword, home_address, home_city, home_state, home_zip, home_country, shipping_address, shipping_city, shipping_state, shipping_zip, shipping_country);
 
res.status(201).json({ message: 'New user registered successfully'});
    }
    catch(error) {
console.error('Error adding user:', error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
    }   
};

//*** User Login ***/
//EXAMPLE LOGIN - RAW -> JSON
/*
{
    "username": "trucklover",
    "password": "1234"
}
*/

export const Login = async (req, res) => {
    const {username, password} = req.body;

    //Check if userName exists 
    // - Should be unique because of registration check
    const [rows] = await checkLoginUserNameExists(username);
    const count = rows[0].count;
      //console.log('count: ', count);  
    if (count === 0) {
        return res.status(400).json({ error: 'Username is incorrect (userController 50' });
    }
    else {
        //Get the password for the username
        const pwdResult = await getLoginUserPswd(username);
        const isMatch = await bcrypt.compare(password, pwdResult);
        if(isMatch) {
//Get the rest of the user info for the token payload.
const [tokenRows] = await userTokenInfo(username);
//console.log('tokenRows: ', tokenRows.userId, tokenRows.username);//, tokenRows.email);

            // Generate JWT token
            const token = generateToken({id: tokenRows.userId, username: tokenRows.username});//, email: tokenRows.email});
  //set the token in an HTTP-only cookie
  res.cookie("Jakes_JWT_Cookie", token, {
    httpOnly: true,
    signed: true,
    secure: process.env.NODE_ENV === 'production', // Set to true in production
    sameSite: 'Strict',
    //maxAge: 60000 // 1 minute for testing.
    maxAge: 3600000 * 2 // 2 hour
  }     
  );
            res.status(201).json({ message: 'User logged in successfully', token });           
    }   
    else {
        return res.status(400).json({ error: 'Username or password is incorrect' });
    }
  }  
};

//User Logout
export const logoutUser = async (req, res) => {
    res.clearCookie("Jakes_JWT_Cookie", {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'Strict'
    });
    res.status(200).json({ message: 'User logged out successfully' });
};

export const authenticateToken = async (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1]; // Get the token from "Bearer TOKEN"

  if (token == null) return res.sendStatus(401); // No token

  jwt.verify(token, secretKey, (err, user) => {
    if (err) return res.sendStatus(403); // Invalid token

    req.user = user; // Attach user info to the request
    next();
  });
}
// Use the middleware on protected API routes (authRoutes)

//*** Get all users ***/
export const reqAllUsers = async (req, res) => {
    try {
        const users =  await getAllUsers();
        console.dir(users);
        res.json(users);
    } catch (error) {
        console.error('Error fetching users:', error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
};

export const reqAuth = async (req, res) => {
try {
        const token = req.signedCookies?.Jakes_JWT_Cookie;

        if (!token) {
            console.log("No cookie found or signature mismatch");
            return res.status(401).json({ authenticated: false });
        }

        const verified = verifyToken(token);

        // Since verifyToken returns null on failure, we must check it here
        if (!verified) {
            console.log('Verification failed inside helper');
            return res.status(401).json({ authenticated: false });
        }
        return res.status(200).json({ authenticated: true });
    } catch (error) {
        console.log('Unexpected crash:', error);
        return res.status(500).json({ error: "Internal Server Error" });
    }
};
