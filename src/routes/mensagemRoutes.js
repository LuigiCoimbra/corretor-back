const express = require('express');
const router = express.Router();
const MensagemController = require('../controllers/MensagemController');
const { body } = require('express-validator');

// Validações
const enviarMensagemValidation = [
    body('content')
        .isString()
        .trim()
        .notEmpty()
        .withMessage('Conteúdo da mensagem é obrigatório'),
    body('conversa_id')
        .isUUID()
        .withMessage('ID de conversa inválido')
];

// Rotas
router.get('/conversa/:conversaId', MensagemController.listarPorConversa);
router.post('/', enviarMensagemValidation, MensagemController.enviar);
router.post('/ia', enviarMensagemValidation, MensagemController.processarIA);

module.exports = router;