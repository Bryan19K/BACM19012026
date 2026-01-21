// controllers/usuarioController.js
const Usuario = require('../models/Usuario');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// Generar JWT
const generateToken = (id) => {
    return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: '30d' });
};

// Registrar Usuario [cite: 6, 8]
const registrarUsuario = async (req, res) => {
    const { nombre, apellido, email, password, telefono } = req.body;
    try {
        const usuarioExiste = await Usuario.findOne({ email });
        if (usuarioExiste) return res.status(400).json({ message: 'Usuario ya existe' });

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        const usuario = await Usuario.create({
            nombre, apellido, email, password: hashedPassword, telefono
        });

        res.status(201).json({
            _id: usuario.id,
            nombre: usuario.nombre,
            email: usuario.email,
            token: generateToken(usuario.id)
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Iniciar Sesion [cite: 1, 6]
const loginUsuario = async (req, res) => {
    const { email, password } = req.body;
    try {
        const usuario = await Usuario.findOne({ email });
        if (usuario && (await bcrypt.compare(password, usuario.password))) {
            res.json({
                _id: usuario.id,
                nombre: usuario.nombre,
                email: usuario.email,
                token: generateToken(usuario.id)
            });
        } else {
            res.status(401).json({ message: 'Credenciales inválidas' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = { registrarUsuario, loginUsuario };