import express from 'express';
import { reqAllUsers, registerUser, Login, logoutUser, authenticateToken, reqAuth } from '../controllers/userController.js';
import {verifyToken} from '../middleware/generateToken.js'

export const authRouter = express.Router();
//Create new user
authRouter.post('/register', registerUser);
//Create user login
authRouter.post('/login', Login);
//Logout user
authRouter.post('/logout', logoutUser);
//Get user login status
authRouter.get('/api/profile', authenticateToken, (req, res) => {
  res.json({ message: `Welcome ${req.user.userId}` });
});

// Get all users
authRouter.get('/users', reqAllUsers);

// Check if user is authenticated 
// To persist login if page is refreshed, etc.
authRouter.get('/checkAuth', reqAuth);
/** 
authRouter.get('/checkAuth', (req, res) => {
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
}); **/

/*
authRouter.get('/checkAuth', (req, res) => {
    console.log("CheckAuth hit!"); // Add this to see if the request even arrives
    try {
const token = req.signedCookies.Jakes_JWT_Cookie;
if (!token) {
        console.log("No token found");
        return res.status(401).json({ authenticated: false }); // Ensure 'return' is used
    }
    console.log('calling verify function');
    const verified = verifyToken(token);
    console.log('called verify function');
return res.status(200).json({ authenticated: true });
    }
    catch{
        console.log('Problem with calling verifyToken Function');
        return res.status(401).json({authenticated: false});
    }
*/

    /*
    const token = req.cookies.Jakes_JWT_Cookie;

    if (!token) {
        console.log("No token found");
        return res.status(401).json({ authenticated: false }); // Ensure 'return' is used
    }

    try {
        const verified = jwt.verify(token, process.env.JWT_SECRET);
        //const verified = verifyToken(token);
        
        return res.status(200).json({ 
            authenticated: true, 
            user: { username: verified.username, id: verified.id }
        })

            } 
        
     catch (err) {
        console.log("JWT Error:", err.message);
        return res.status(401).json({ authenticated: false }); // Response must be sent here too!
    }
        */
//});