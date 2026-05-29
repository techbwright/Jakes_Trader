import dotenv from 'dotenv/config';
import express from 'express';
import cors from 'cors';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import jwt from 'jsonwebtoken';
import cookieParser from 'cookie-parser';
import { carsRouter } from './routes/carRoutes.js';
import { authRouter } from './routes/authRoutes.js';
           
const port = process.env.PORT || 8000;
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
//Serve Images
app.use('/api/uploads', express.static(path.join(__dirname, 'routes', 'uploads')));

app.use(cors({
  origin: 'http://localhost:3000', //Vue app's origin
  credentials: true, // Required to allow cookies to be sent cross-origin
}));
//Request body parsing middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
//Persist Client Login
app.use(cookieParser(process.env.JWT_SECRET));

//*** Routes ***/
app.use(carsRouter);
app.use(authRouter);

app.listen(port, () => console.log(`Server Is Running On Port ${port}`));

