const express = require('express');
const router = express.Router();
const AuthController = require('../controllers/AuthController');
const authMiddleware = require('../middleware/authMiddleware');
const { body } = require('express-validator');

// Validação para login
const loginValidation = [
    body('email')
        .isEmail()
        .withMessage('Email inválido')
        .normalizeEmail(),
    body('senha')
        .isLength({ min: 6 })
        .withMessage('A senha deve ter no mínimo 6 caracteres')
];

// Rotas de autenticação
router.post('/login', loginValidation, AuthController.login);
router.post('/register', AuthController.register);
router.post('/verify-token', AuthController.verificarToken);
// router.post('/logout', authMiddleware, AuthController.logout);

module.exports = router;