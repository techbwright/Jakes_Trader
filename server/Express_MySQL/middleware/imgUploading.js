import multer from 'multer';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import { getMaxID } from '../models/carModel.js';
//Generate unique filename for uploaded image using max ID from car listings
const listingNo = await getMaxID() + 1;
console.log(listingNo.toString());
const imgName = 'car_' + listingNo.toString();
//Configure multer storage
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
    cb(null, imgName + path.extname(file.originalname));
  }
});

const upload = multer({ storage });
export default upload;