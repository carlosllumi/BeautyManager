
const express = require('express');
const router = express.Router();

const {
    listarUsuariosClientes,
    listarUsuariosEstilistas,
    crearUsuarioEstilista
} = require('../controllers/usuarioController');

// Usuarios clientes
router.get('/clientes', listarUsuariosClientes);

// Usuarios estilistas
router.get('/estilistas', listarUsuariosEstilistas);

// Registrar usuario estilista
router.post('/estilistas', crearUsuarioEstilista);

module.exports = router;
