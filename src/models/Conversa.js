const { Model, DataTypes } = require('sequelize');
const sequelize = require('../config/database');
const { Mensagem } = require('./Mensagem');

class Conversa extends Model {}

Conversa.init({
    id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true
    },
    ultima_mensagem: {
        type: DataTypes.TEXT,
        allowNull: true
    },
    usuario_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
            model: 'usuarios',
            key: 'id'
        },
        onDelete: 'CASCADE'
    },
    created_at: {
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW
    },
    updated_at: {
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW
    },
    mensagem_id: {
        type: DataTypes.UUID,
        allowNull: true,
        references: {
            model: 'mensagens',
            key: 'id'
        },
        onDelete: 'CASCADE'
    }
}, {
    sequelize,
    modelName: 'Conversa',
    tableName: 'conversas',
    timestamps: true,
    underscored: true
});

// Definir associações
Conversa.hasMany(Mensagem, {
    foreignKey: 'conversa_id',
    as: 'mensagens'
});

module.exports = { Conversa };