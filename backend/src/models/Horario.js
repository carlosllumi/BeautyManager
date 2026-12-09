
const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const Horario = sequelize.define('Horario', {

    id_horario: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },

    id_empleado: {
        type: DataTypes.INTEGER,
        allowNull: false
    },

    dia_semana: {
        type: DataTypes.TINYINT,
        allowNull: false
    },

    hora_inicio: {
        type: DataTypes.TIME,
        allowNull: false
    },

    hora_fin: {
        type: DataTypes.TIME,
        allowNull: false
    },

    activo: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
        defaultValue: true
    }

}, {
    tableName: 'HORARIOS',
    timestamps: false
});

module.exports = Horario;
