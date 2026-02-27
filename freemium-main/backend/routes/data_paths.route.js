const dataController = require('../controllers/data.controller');

const express = require('express');
const router = express.Router();

router.get('/path1', dataController.Path1);
router.get('/path2', dataController.Path2);
router.get('/path3', dataController.Path3);

module.exports = router;