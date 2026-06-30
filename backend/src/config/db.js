const mysql = require("mysql2");

const db = mysql.createConnection({
    host:'localhost',
    user:'root',
    password:'',
    database:'berwashop'
});
db.connect((err) => {
    if(err){
        console.log("Error connecting to database:", err);
        return;
    
    }else{
        console.log("Connected to database");
    }
});
module.exports = db;