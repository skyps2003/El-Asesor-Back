const express = require('express');
const router = express.Router();
const { procesarMensaje } = require('../controllers/chatController');

// Endpoint principal que consumirá React
router.post('/', procesarMensaje);

module.exports = router;
