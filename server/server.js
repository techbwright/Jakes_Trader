import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv/config';
//import multer from 'multer';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import jwt from 'jsonwebtoken';
import { carsRouter } from './routes/carRoutes.js';
import { authRouter } from './routes/authRoutes.js';
import cookieParser from 'cookie-parser';           
const port = process.env.PORT || 8000;
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
//Serve Images
app.use('/api/uploads', express.static(path.join(__dirname, 'middleware', 'uploads')));

app.use(cors({
  origin: 'http://localhost:3000', //Vue app's origin
  credentials: true, // Required to allow cookies to be sent cross-origin
}));
//Request body parsing middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

//*** Routes ***/
app.use(carsRouter);
app.use(authRouter);

app.use(cookieParser);

app.listen(port, () => console.log(`Server Is Running On Port ${port}`));

