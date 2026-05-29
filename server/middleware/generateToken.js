import jwt from 'jsonwebtoken';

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
  return token;
};

export const verifyToken = (token) => {
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    //console.log('verifyToken Success');
    return decoded; 
  } catch (err) {
    //console.log('JWT Verify Error: ', err.message);
    return null; // This returns null instead of throwing
  }
};

export default {verifyToken};