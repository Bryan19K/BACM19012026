// models/Cliente.js
const mongoose = require('mongoose');

const clienteSchema = mongoose.Schema({
    dui: { type: String, required: true, unique: true }, // [cite: 22, 29, 36]
    nombre: { type: String, required: true }, // [cite: 24, 33, 38]
    telefono: { type: String, required: true }, // [cite: 32, 37]
    direccion: { type: String, required: true } // [cite: 30, 42]
});

module.exports = mongoose.model('Cliente', clienteSchema);