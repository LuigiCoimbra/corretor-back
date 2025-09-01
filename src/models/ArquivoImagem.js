const { Model, DataTypes } = require('sequelize');
const sequelize = require('../config/database');

class ArquivoImagem extends Model {}

ArquivoImagem.init({
    id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true
    },
    nome_original: {
        type: DataTypes.STRING(255),
        allowNull: false
    },
    nome_arquivo: {
        type: DataTypes.STRING(255),
        allowNull: false,
        unique: true
    },
    caminho_arquivo: {
        type: DataTypes.STRING(500),
        allowNull: false
    },
    tipo_mime: {
        type: DataTypes.STRING(100),
        allowNull: false
    },
    tamanho_bytes: {
        type: DataTypes.BIGINT,
        allowNull: false
    },
    largura: {
        type: DataTypes.INTEGER,
        allowNull: true
    },
    altura: {
        type: DataTypes.INTEGER,
        allowNull: true
    },
    usuario_id: {
        type: DataTypes.INTEGER,
        allowNull: true,
        references: {
            model: 'usuarios',
            key: 'id'
        },
        onDelete: 'SET NULL'
    },
    mensagem_id: {
        type: DataTypes.UUID,
        allowNull: true,
        references: {
            model: 'mensagens',
            key: 'id'
        },
        onDelete: 'CASCADE'
    },
    conversa_id: {
        type: DataTypes.UUID,
        allowNull: true,
        references: {
            model: 'conversas',
            key: 'id'
        },
        onDelete: 'CASCADE'
    },
    url_publica: {
        type: DataTypes.STRING(500),
        allowNull: true
    },
    is_ativo: {
        type: DataTypes.BOOLEAN,
        defaultValue: true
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
    modelName: 'ArquivoImagem',
    tableName: 'arquivos_imagem',
    timestamps: true,
    underscored: true,
    validate: {
        referenciaExiste() {
            if (!this.usuario_id && !this.mensagem_id && !this.conversa_id) {
                throw new Error('Pelo menos uma referência (usuário, mensagem ou conversa) deve existir');
            }
        }
    }
});

module.exports = { ArquivoImagem };