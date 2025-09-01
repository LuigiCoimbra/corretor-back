const { Model, DataTypes } = require('sequelize');
const sequelize = require('../config/database');

class Mensagem extends Model {}

Mensagem.init({
    id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true
    },
    content: {
        type: DataTypes.TEXT,
        allowNull: false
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
    conversa_id: {
        type: DataTypes.UUID,
        allowNull: false,
        references: {
            model: 'conversas',
            key: 'id'
        },
        onDelete: 'CASCADE'
    },
    data_envio: {
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW
    },
    created_at: {
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW
    },
    updated_at: {
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW
    },
    tipo: {
        type: DataTypes.INTEGER,
        allowNull: true,
        references: {
            model: 'tipos',
            key: 'id'
        },
        onDelete: 'CASCADE'
    }
}, {
    sequelize,
    modelName: 'Mensagem',
    tableName: 'mensagens',
    timestamps: true,
    underscored: true
});

module.exports = { Mensagem };