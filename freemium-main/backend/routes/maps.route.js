const mapsController = require('../controllers/maps.controller');

const express = require('express');
const router = express.Router();

router.post('/upload', mapsController.upload);

module.exports = router;