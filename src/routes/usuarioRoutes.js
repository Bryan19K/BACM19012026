// routes/usuarioRoutes.js
const express = require('express');
const router = express.Router();
const { registrarUsuario, loginUsuario } = require('../controllers/usuarioController');

router.post('/register', registrarUsuario); // Publico 
router.post('/login', loginUsuario);       // Publico 

module.exports = router;