import express from 'express';
import { reqAllUsers, registerUser, Login, logoutUser, authenticateToken } from '../controllers/userController.js';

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

//Get all users
authRouter.get('/users', reqAllUsers);