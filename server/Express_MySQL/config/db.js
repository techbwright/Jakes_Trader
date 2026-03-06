import mysql from 'mysql2/promise';
import dotenv from 'dotenv/config';
//npm i dotenv to bring in env file

export const pool = mysql.createPool({
    host: process.env.MySQL_SERVER,
    user: process.env.MySQL_USER,
    password: process.env.MySQL_PASSWORD,
    database: process.env.MySQL_DATABASE
});