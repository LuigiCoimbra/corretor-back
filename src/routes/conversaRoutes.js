const express = require('express');
const router = express.Router();
const ConversaController = require('../controllers/ConversaController');
const { body } = require('express-validator');

// Validações
const atualizarConversaValidation = [
    body('ultima_mensagem')
        .optional()
        .isString()
        .trim()
        .notEmpty()
        .withMessage('Última mensagem inválida')
];

// Rotas
router.get('/', ConversaController.listar);
router.post('/', ConversaController.criar);
router.get('/:id', ConversaController.buscarPorId);
router.put('/:id', atualizarConversaValidation, ConversaController.atualizar);
router.delete('/:id', ConversaController.deletar);

module.exports = router;