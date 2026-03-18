import multer from 'multer';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
//import { getMaxID } from '../models/carModel.js';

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
    const uniqueName = 'Car_' + Date.now();
    cb(null, uniqueName + path.extname(file.originalname));
    //console.log('Image uploaded with filename: ' + uniqueName + path.extname(file.originalname));
  }
});

const upload = multer({ storage,
  limits: { fileSize: 6 * 1024 * 1024 }, // Limit file size to 6MB
  fileFilter: (req, file, cb) => {
    //console.log('File Mime type: ' + file.mimetype);
    const filetypes = /jpeg|jpg|png/; 
    const extname = filetypes.test(path.extname(file.originalname).toLowerCase());
    console.log('File extension valid: ' + extname);
    // Check mime type as well
    //This does not work - gets from client which is not reliable. 
    //TODO: Implement "file-type" package or something like it to get a more secure result..
    const mimetype = filetypes.test(file.mimetype);
    console.log('File mimetype valid: ' + mimetype);
    if (extname && mimetype) {
      
      return cb(null, true);
    }
    else {
      cb(new Error( 'Only .jpeg, .jpg, and .png files are allowed!'));
    }
  }         
 });
export default upload;