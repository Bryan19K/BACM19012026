// models/Usuario.js
const mongoose = require('mongoose');

const usuarioSchema = mongoose.Schema({
    nombre: { type: String, required: true }, // [cite: 13]
    apellido: { type: String, required: true }, // [cite: 17]
    email: { type: String, required: true, unique: true }, // [cite: 14]
    password: { type: String, required: true }, // [cite: 15]
    telefono: { type: String, required: false } // [cite: 18]
});

module.exports = mongoose.model('Usuario', usuarioSchema);