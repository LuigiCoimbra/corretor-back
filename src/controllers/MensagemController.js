const { Mensagem } = require('../models/Mensagem');
const { Conversa } = require('../models/Conversa');
const { ArquivoImagem } = require('../models/ArquivoImagem');
const { processarMensagemIA } = require('../services/IAService');

class MensagemController {
    async listarPorConversa(req, res) {
        try {
            const { conversaId } = req.params;

            // Verificar se a conversa pertence ao usuário
            const conversa = await Conversa.findOne({
                where: {
                    id: conversaId,
                    usuario_id: req.usuario.id
                }
            });

            if (!conversa) {
                return res.status(404).json({ error: 'Conversa não encontrada' });
            }

            const mensagens = await Mensagem.findAll({
                where: { conversa_id: conversaId },
                order: [['data_envio', 'ASC']]
            });

            return res.json(mensagens);
        } catch (error) {
            console.error('Erro ao listar mensagens:', error);
            return res.status(500).json({ error: 'Erro ao listar mensagens' });
        }
    }

    async enviar(req, res) {
        try {
            const { content, conversa_id, imagem } = req.body;
            var imagem_anexada = null;
            if (!conversa_id) {
                return res.status(400).json({ error: 'ID da conversa é obrigatório' });
            }

            // Verificar se a conversa pertence ao usuário
            const conversa = await Conversa.findOne({
                where: {
                    id: conversa_id,
                    usuario_id: req.usuario.id
                }
            });

            
            if (!conversa) {
                return res.status(404).json({ error: 'Conversa não encontrada' });
            }
            if (imagem) {
                imagem_anexada = await ArquivoImagem.findOne({
                    where: {
                        nome_original: imagem.alt,
                        conversa_id: conversa_id
                    }
                })

            }
            
            // Criar mensagem do usuário
            const mensagem = await Mensagem.create({
                content,
                conversa_id,
                usuario_id: req.usuario.id
            });
            if (imagem_anexada) {
                await imagem_anexada.update({
                    mensagem_id: mensagem.id
                })
            }
            await conversa.update({ ultima_mensagem: content });

            // Atualizar última mensagem da conversa

            return imagem_anexada ? res.status(200).json({mensagem, imagem_anexada}) : res.status(200).json(mensagem);
        } catch (error) {
            console.error('Erro ao enviar mensagem:', error);
            return res.status(500).json({ error: 'Erro ao enviar mensagem' });
        }
    }

    async processarIA(req, res) {
        try {
            const { content, conversa_id } = req.body;

            if (!conversa_id) {
                return res.status(400).json({ error: 'ID da conversa é obrigatório' });
            }

            // Verificar se a conversa pertence ao usuário
            const conversa = await Conversa.findOne({
                where: {
                    id: conversa_id,
                    usuario_id: req.usuario.id
                }
            });

            if (!conversa) {
                return res.status(404).json({ error: 'Conversa não encontrada' });
            }

            // Processar mensagem com IA
            const respostaIA = await processarMensagemIA(content);

            // Criar mensagem da IA
            const mensagemIA = await Mensagem.create({
                content: respostaIA,
                conversa_id,
                usuario_id: req.usuario.id // ou um ID específico para a IA
            });

            // Atualizar última mensagem da conversa
            await conversa.update({ ultima_mensagem: respostaIA });

            return res.json(mensagemIA);
        } catch (error) {
            console.error('Erro ao processar mensagem com IA:', error);
            return res.status(500).json({ error: 'Erro ao processar mensagem com IA' });
        }
    }
}

module.exports = new MensagemController();