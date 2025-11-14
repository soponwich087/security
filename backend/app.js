//after add codeql
require('dotenv').config(); 
const mysql = require('mysql');
const connection = mysql.createConnection({
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    DATABASE: process.env.DB_DATABASE || 'mydatabase' 
});
connection.connect((err) => {
    if (err) {
        console.error('Error connecting to database: ' + err.stack);
        return;
    }
    console.log('Connected to database as id ' + connection.threadId);
});
const { getUser } = require('./routes/users');
console.log("Backend running");
console.log(getUser("admin"));
// improve logging
