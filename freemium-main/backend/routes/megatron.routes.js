const megatronController = require('../controllers/megatron.controller');

const multer = require('multer');
const upload = multer({ storage: multer.memoryStorage() })

const express = require('express');
const AuthenticationServices = require('../services/auth.service');
const router = express.Router();

router.get('/Scorecard', megatronController.scorecard);
router.post('/Compass', megatronController.compass);
router.post(
    '/DocumentToText',
    upload.single("file"),
    AuthenticationServices.authenticateBody,
    megatronController.document_to_text
);

module.exports = router;