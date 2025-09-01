const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const ImagemController = require('../controllers/ImagemController');

// Configuração do Multer
const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, path.join(process.env.UPLOAD_DIR || 'uploads', 'temp'));
    },
    filename: function (req, file, cb) {
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
        cb(null, uniqueSuffix + path.extname(file.originalname));
    }
});

const fileFilter = (req, file, cb) => {
    // Verificar tipo MIME
    const allowedMimes = [
        'image/jpeg',
        'image/jpg',
        'image/png',
        'image/gif'
    ];

    if (allowedMimes.includes(file.mimetype)) {
        cb(null, true);
    } else {
        cb(new Error('Tipo de arquivo inválido'));
    }
};

const upload = multer({
    storage: storage,
    fileFilter: fileFilter,
    limits: {
        fileSize: parseInt(process.env.MAX_FILE_SIZE) || 5 * 1024 * 1024 // 5MB default
    }
});

// Middleware de tratamento de erro do Multer
const handleMulterError = (err, req, res, next) => {
    if (err instanceof multer.MulterError) {
        if (err.code === 'LIMIT_FILE_SIZE') {
            return res.status(400).json({ error: 'Arquivo muito grande' });
        }
        return res.status(400).json({ error: 'Erro no upload do arquivo' });
    }
    if (err) {
        return res.status(400).json({ error: err.message });
    }
    next();
};

// Rotas
router.post('/upload', 
    upload.single('imagem'), 
    handleMulterError, 
    ImagemController.upload
);

router.get('/:filename', ImagemController.servirImagem);

module.exports = router;