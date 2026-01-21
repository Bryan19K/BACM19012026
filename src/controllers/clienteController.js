// controllers/clienteController.js
const Cliente = require('../models/Cliente');

// Obtener Clientes (Buscar) - Pagina 2 [cite: 20, 23]
const getClientes = async (req, res) => {
    try {
        const keyword = req.query.keyword ? {
            $or: [
                { nombre: { $regex: req.query.keyword, $options: 'i' } },
                { dui: { $regex: req.query.keyword, $options: 'i' } },
            ],
        } : {};
        const clientes = await Cliente.find(keyword);
        res.json(clientes);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Crear Cliente - Pagina 2 [cite: 27, 31]
const crearCliente = async (req, res) => {
    const { dui, nombre, telefono, direccion } = req.body;
    try {
        const cliente = new Cliente({ dui, nombre, telefono, direccion });
        const clienteGuardado = await cliente.save();
        res.status(201).json(clienteGuardado);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// Obtener Cliente por ID (Detalle/Editar) - Pagina 3 y 4 [cite: 34, 57]
const getClienteById = async (req, res) => {
    try {
        const cliente = await Cliente.findById(req.params.id);
        if (cliente) {
            res.json(cliente);
        } else {
            res.status(404).json({ message: 'Cliente no encontrado' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Actualizar Cliente - Pagina 3 [cite: 34, 45]
const updateCliente = async (req, res) => {
    try {
        const cliente = await Cliente.findById(req.params.id);
        if (cliente) {
            cliente.nombre = req.body.nombre || cliente.nombre;
            cliente.telefono = req.body.telefono || cliente.telefono;
            cliente.direccion = req.body.direccion || cliente.direccion;
            cliente.dui = req.body.dui || cliente.dui;

            const clienteActualizado = await cliente.save();
            res.json(clienteActualizado);
        } else {
            res.status(404).json({ message: 'Cliente no encontrado' });
        }
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// Eliminar Cliente - Pagina 3 [cite: 46, 56]
const deleteCliente = async (req, res) => {
    try {
        const cliente = await Cliente.findById(req.params.id);
        if (cliente) {
            await cliente.deleteOne();
            res.json({ message: 'Cliente eliminado' });
        } else {
            res.status(404).json({ message: 'Cliente no encontrado' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = { getClientes, crearCliente, getClienteById, updateCliente, deleteCliente };