const { ArquivoImagem } = require('../models/ArquivoImagem');
const { Mensagem } = require('../models/Mensagem');
const sharp = require('sharp');
const path = require('path');
const fs = require('fs').promises;
const { v4: uuidv4, validate: uuidValidate } = require('uuid');

// Função auxiliar para validar UUID
function isValidUUID(uuid) {
    return uuid && uuidValidate(uuid);
}

class ImagemController {
    async upload(req, res) {
        try {
            if (!req.file) {
                return res.status(400).json({ error: 'Nenhum arquivo enviado' });
            }
            console.log(req.body)
            const { originalname, mimetype, size, path: tempPath } = req.file;
            let { usuario_id, conversa_id } = req.body;

            // Converter IDs para os tipos corretos
            usuario_id = usuario_id ? parseInt(usuario_id) : null;
            conversa_id = conversa_id || null;

            // Verificar se a conversa foi fornecida
            if (!conversa_id) {
                return res.status(400).json({ error: 'ID da conversa é obrigatório' });
            }

            // Validar formato dos IDs
            if (usuario_id && isNaN(usuario_id)) {
                return res.status(400).json({ error: 'ID de usuário inválido' });
            }
            if (!isValidUUID(conversa_id)) {
                return res.status(400).json({ error: 'ID da conversa inválido' });
            }

            
            // Processar imagem com sharp
            const processedImageBuffer = await sharp(tempPath)
                .resize(1024, 1024, { // Tamanho máximo
                    fit: 'inside',
                    withoutEnlargement: true
                })
                .toBuffer();

            // Obter dimensões da imagem processada
            const metadata = await sharp(processedImageBuffer).metadata();

            // Gerar nome único para o arquivo
            const extension = path.extname(originalname);
            const nomeArquivo = `${uuidv4()}${extension}`;
            const uploadDir = path.join(process.env.UPLOAD_DIR || 'uploads');
            const caminhoArquivo = path.join(uploadDir, nomeArquivo);

            // Criar diretório de upload se não existir
            await fs.mkdir(uploadDir, { recursive: true });

            // Salvar arquivo processado
            await fs.writeFile(caminhoArquivo, processedImageBuffer);

            // Gerar URL pública
            const urlPublica = `/uploads/${nomeArquivo}`;

            // Criar registro no banco
            const imagem = await ArquivoImagem.create({
                nome_original: originalname,
                nome_arquivo: nomeArquivo,
                caminho_arquivo: caminhoArquivo,
                tipo_mime: mimetype,
                tamanho_bytes: size,
                largura: metadata.width,
                altura: metadata.height,
                usuario_id,
                mensagem_id: null,
                conversa_id,
                url_publica: urlPublica
            });

            // Remover arquivo temporário
            await fs.unlink(tempPath);

            return res.status(201).json(imagem);
        } catch (error) {
            console.error('Erro no upload de imagem:', error);
            // Tentar remover arquivo temporário em caso de erro
            if (req.file?.path) {
                try {
                    await fs.unlink(req.file.path);
                } catch (unlinkError) {
                    console.error('Erro ao remover arquivo temporário:', unlinkError);
                }
            }
            return res.status(500).json({ error: 'Erro no upload de imagem' });
        }
    }

    async servirImagem(req, res) {
        try {
            const { filename } = req.params;

            const imagem = await ArquivoImagem.findOne({
                where: {
                    nome_arquivo: filename,
                    is_ativo: true
                }
            });

            if (!imagem) {
                return res.status(404).json({ error: 'Imagem não encontrada' });
            }

            // Verificar se o arquivo existe
            try {
                await fs.access(imagem.caminho_arquivo);
            } catch (error) {
                return res.status(404).json({ error: 'Arquivo não encontrado' });
            }

            // Configurar headers
            res.setHeader('Content-Type', imagem.tipo_mime);
            res.setHeader('Content-Disposition', `inline; filename="${imagem.nome_original}"`);

            // Enviar arquivo
            return res.sendFile(path.resolve(imagem.caminho_arquivo));
        } catch (error) {
            console.error('Erro ao servir imagem:', error);
            return res.status(500).json({ error: 'Erro ao servir imagem' });
        }
    }
}

module.exports = new ImagemController();