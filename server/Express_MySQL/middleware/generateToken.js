import jwt from 'jsonwebtoken';
import dotenv from 'dotenv/config';

export const generateToken = (user, res) => {
  // Create a payload with user information
  const payload = {
    id: user.id,
    username: user.username//,
    //email: user.email
  };
  //console.log('Payload:', payload);

  // Sign the token with a secret key and set an expiration time
  const token = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: '1h' });
  //console.log('(generateToken 15) Access Token from generator:', token);
  
  /*
  //set the token in an HTTP-only cookie
  res.cookie("JWT", token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production', // Set to true in production
    sameSite: 'Strict',
    maxAge: 3600000 // 1 hour
  }     
  );*/
  return token;
};

export const verifyToken = (token) => {
  try {
    // Verify the token using the secret key
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    //console.log('verifyToken Success (33)');
    return decoded;
  } catch (err) {
    // Token is invalid or expired
    console.log('Error fetching token: ', err);
    return null;
  }
};  