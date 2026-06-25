const jwt = require('jsonwebtoken'); 
const generateAccessToken = (id) => 
    jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_ACCESS_EXPIRY }); 
const generateRefreshToken = (id) => 
    jwt.sign({ id }, process.env.JWT_REFRESH_SECRET, { expiresIn: 
        process.env.JWT_REFRESH_EXPIRY }); 
module.exports = { generateAccessToken, generateRefreshToken };