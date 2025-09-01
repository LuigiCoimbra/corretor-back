CREATE TABLE usuarios (
    id SERIAL PRIMARY KEY,
    nome VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL UNIQUE,
    senha VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE EXTENSION IF NOT EXISTS "pgcrypto";

CREATE TABLE mensagens (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    content TEXT NOT NULL,
    usuario_id INTEGER NOT NULL,
    data_envio TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    CONSTRAINT fk_mensagens_usuario 
        FOREIGN KEY (usuario_id) 
        REFERENCES usuarios(id) 
        ON DELETE CASCADE
);

CREATE TABLE conversas (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    ultima_mensagem TEXT,
    usuario_id INTEGER NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    CONSTRAINT fk_conversas_usuario 
        FOREIGN KEY (usuario_id) 
        REFERENCES usuarios(id) 
        ON DELETE CASCADE
);

ALTER TABLE mensagens 
ADD COLUMN conversa_id UUID NOT NULL,
ADD CONSTRAINT fk_mensagens_conversa 
    FOREIGN KEY (conversa_id) 
    REFERENCES conversas(id) 
    ON DELETE CASCADE;

CREATE TABLE arquivos_imagem (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    nome_original VARCHAR(255) NOT NULL,
    nome_arquivo VARCHAR(255) NOT NULL UNIQUE,
    caminho_arquivo VARCHAR(500) NOT NULL,
    tipo_mime VARCHAR(100) NOT NULL,
    tamanho_bytes BIGINT NOT NULL,
    largura INTEGER,
    altura INTEGER,
    usuario_id INTEGER,
    mensagem_id UUID,
    conversa_id UUID,
    url_publica VARCHAR(500),
    is_ativo BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    -- Chaves estrangeiras
    CONSTRAINT fk_imagem_usuario 
        FOREIGN KEY (usuario_id) 
        REFERENCES usuarios(id) 
        ON DELETE SET NULL,
        
    CONSTRAINT fk_imagem_mensagem 
        FOREIGN KEY (mensagem_id) 
        REFERENCES mensagens(id) 
        ON DELETE CASCADE,
        
    CONSTRAINT fk_imagem_conversa 
        FOREIGN KEY (conversa_id) 
        REFERENCES conversas(id) 
        ON DELETE CASCADE,
    
    -- Constraint para garantir que pelo menos uma referência existe
    CONSTRAINT check_referencia 
        CHECK (usuario_id IS NOT NULL OR mensagem_id IS NOT NULL OR conversa_id IS NOT NULL)
);

CREATE INDEX idx_arquivos_imagem_usuario ON arquivos_imagem(usuario_id);
CREATE INDEX idx_arquivos_imagem_mensagem ON arquivos_imagem(mensagem_id);
CREATE INDEX idx_arquivos_imagem_conversa ON arquivos_imagem(conversa_id);
CREATE INDEX idx_arquivos_imagem_ativo ON arquivos_imagem(is_ativo);