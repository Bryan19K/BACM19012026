// routes/clienteRoutes.js
const express = require('express');
const router = express.Router();
const { getClientes, crearCliente, getClienteById, updateCliente, deleteCliente } = require('../controllers/clienteController');
const { protect } = require('../middleware/authMiddleware');

// Todas las rutas protegidas con JWT
router.route('/').get(protect, getClientes).post(protect, crearCliente);
router.route('/:id')
    .get(protect, getClienteById)
    .put(protect, updateCliente)
    .delete(protect, deleteCliente);

module.exports = router;