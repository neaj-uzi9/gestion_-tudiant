const mysql= require('mysql2');

// Configuration de la connexion à la base de données MySQL
const pool = mysql.createPool({
    host: 'localhost',
    user: 'your_db_user',
    password: 'your_db_password',
    database: 'your_db_name',
    port: 3306, // Port par défaut de MySQL
});

module.exports = pool;