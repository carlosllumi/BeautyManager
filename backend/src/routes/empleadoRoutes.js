
const express = require('express');
const router = express.Router();

const {
    listarEmpleados,
    crearEmpleado,
    actualizarEmpleado,
    desactivarEmpleado
} = require('../controllers/empleadoController');

// Consultar empleados
router.get('/', listarEmpleados);

// Registrar empleado
router.post('/', crearEmpleado);

// Actualizar empleado
router.put('/:id', actualizarEmpleado);

// Desactivar empleado
router.patch('/:id/desactivar', desactivarEmpleado);

module.exports = router;
