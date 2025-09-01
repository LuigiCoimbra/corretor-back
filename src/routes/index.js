const express = require('express');
const router = express.Router();
const authRoutes = require('./authRoutes');
const conversaRoutes = require('./conversaRoutes');
const mensagemRoutes = require('./mensagemRoutes');
const imagemRoutes = require('./imagemRoutes');
const authMiddleware = require('../middleware/authMiddleware');

// Rotas públicas
router.use('/auth', authRoutes);

// Middleware de autenticação para rotas protegidas
router.use(authMiddleware);

// Rotas protegidas
router.use('/conversas', conversaRoutes);
router.use('/mensagens', mensagemRoutes);
router.use('/imagens', imagemRoutes);

module.exports = router;