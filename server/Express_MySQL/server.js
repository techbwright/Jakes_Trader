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

//console.log(path.join(__dirname, 'middleware', 'uploads').toString());

/*** Image Upload Section ***/
/*
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
// Set up storage engine for multer
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const uploadDir = path.join(__dirname, 'uploads/');
    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir);
    }
    cb(null, uploadDir);
  },
  //Name the uploaded file.
  filename: (req, file, cb) => {
    cb(null, 'Billy' + path.extname(file.originalname));
  }
});
const upload = multer({ storage });

// Serve static files from the uploads directory
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Endpoint to handle image uploads
app.post('/upload', upload.single('image'), (req, res) => {
  if (!req.file) {
    console.log('No files where uploaded.');
    return res.status(400).send('No files where uploaded.');
    
  }
  res.status(201).send('Image uploaded successfully.');
  //res.send(JSON.stringify({ imageUrl: `/uploads/${req.file.filename}` }));
  console.log('Upload successful, file saved as:', req.file.filename);
});
*/
/*** End Image Upload Section ***/


/*** User Login Section ***/
/*
//Generate a JWT token
const payload = { sub: '12345', role: 'user' };
const secret = process.env.JWT_SECRET;

const token = jwt.sign(payload, secret, {
  expiresIn: '15m'
});
console.log('Access Token:', token);

//Function to verify a JWT token
function authenticateToken(req, res, next) {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({ message: 'Token missing' });
  }

  jwt.verify(token, process.env.JWT_SECRET, (err, decoded) => {
    if (err) {
      return res.status(403).json({ message: 'Invalid or expired token' });
    }

    req.user = decoded;
    next();
  });
}
*/
/*** End User Login Section ***/


