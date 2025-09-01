const { Conversa } = require('../models/Conversa');
const { Mensagem } = require('../models/Mensagem');

class ConversaController {
    async listar(req, res) {
        try {
            const conversas = await Conversa.findAll({
                where: { usuario_id: req.usuario.id },
                order: [['updated_at', 'DESC']]
            });

            return res.json(conversas);
        } catch (error) {
            console.error('Erro ao listar conversas:', error);
            return res.status(500).json({ error: 'Erro ao listar conversas' });
        }
    }

    async criar(req, res) {
        try {
            const conversa = await Conversa.create({
                usuario_id: req.usuario.id
            });

            return res.status(201).json(conversa);
        } catch (error) {
            console.error('Erro ao criar conversa:', error);
            return res.status(500).json({ error: 'Erro ao criar conversa' });
        }
    }

    async buscarPorId(req, res) {
        try {
            const { id } = req.params;
            console.log(req)
            const conversa = await Conversa.findOne({
                where: {
                    id,
                    usuario_id: req.usuario.id
                },
                include: [{
                    association: 'mensagens',
                    order: [['data_envio', 'ASC']]
                }]
            });

            if (!conversa) {
                return res.status(404).json({ error: 'Conversa não encontrada' });
            }

            return res.json(conversa);
        } catch (error) {
            console.error('Erro ao buscar conversa:', error);
            return res.status(500).json({ error: 'Erro ao buscar conversa' });
        }
    }

    async atualizar(req, res) {
        try {
            const { id } = req.params;
            const { ultima_mensagem } = req.body;

            const conversa = await Conversa.findOne({
                where: {
                    id,
                    usuario_id: req.usuario.id
                }
            });

            if (!conversa) {
                return res.status(404).json({ error: 'Conversa não encontrada' });
            }

            await conversa.update({ ultima_mensagem });

            return res.json(conversa);
        } catch (error) {
            console.error('Erro ao atualizar conversa:', error);
            return res.status(500).json({ error: 'Erro ao atualizar conversa' });
        }
    }

    async deletar(req, res) {
        try {
            const { id } = req.params;

            const conversa = await Conversa.findOne({
                where: {
                    id,
                    usuario_id: req.usuario.id
                }
            });

            if (!conversa) {
                return res.status(404).json({ error: 'Conversa não encontrada' });
            }

            await conversa.destroy();

            return res.status(204).send();
        } catch (error) {
            console.error('Erro ao deletar conversa:', error);
            return res.status(500).json({ error: 'Erro ao deletar conversa' });
        }
    }
}

module.exports = new ConversaController();