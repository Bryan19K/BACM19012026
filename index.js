const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');

// 1. Configurar dotenv primero
dotenv.config(); 

// 2. Luego importar la base de datos
const connectDB = require('./src/config/db'); 

const app = express();
app.use(express.json());
app.use(cors());

// Conectar BD
connectDB();

// Rutas...
app.use('/api/usuarios', require('./src/routes/usuarioRoutes'));
app.use('/api/clientes', require('./src/routes/clienteRoutes'));

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`Servidor en puerto ${PORT}`));