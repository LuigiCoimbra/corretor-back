const { Model, DataTypes } = require('sequelize');
const sequelize = require('../config/database');

class Tipos extends Model {}

Tipos.init({
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    titulo: {
        type: DataTypes.STRING,
        allowNull: false
    },
    created_at: {
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW
    },
    updated_at: {
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW
    }
}, {
    sequelize,
    modelName: 'Tipos',
    tableName: 'tipos',
    timestamps: true,
    underscored: true
});
