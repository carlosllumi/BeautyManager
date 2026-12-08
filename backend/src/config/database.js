
require('dotenv').config();

// Forzar la inclusión del controlador SQL Server en Vercel
const { Sequelize } = require('sequelize');

const sequelize = new Sequelize(
    process.env.DB_NAME,
    process.env.DB_USER,
    process.env.DB_PASSWORD,
    {
        host: process.env.DB_HOST,
        dialect: 'mssql',
        dialectOptions: {
            options: {
                encrypt: true,
                trustServerCertificate: true
            }
        },
        logging: false,
        pool: {
            max: 5,
            min: 0,
            acquire: 30000,
            idle: 10000
        }
    }
);

async function conectarDB() {
    try {
        await sequelize.authenticate();
        console.log('SQL SERVER CONECTADO');
        console.log('Base de datos: BeautyManagerDB');
    } catch (error) {
        console.error('Error de conexión:', error.message);
        throw error;
    }
}

module.exports = {
    sequelize,
    conectarDB
};
