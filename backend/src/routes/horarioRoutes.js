
const express = require('express');
const router = express.Router();

const {
    listarHorarios,
    crearHorario,
    actualizarHorario,
    desactivarHorario
} = require('../controllers/horarioController');

router.get('/', listarHorarios);
router.post('/', crearHorario);
router.put('/:id', actualizarHorario);
router.patch('/:id/desactivar', desactivarHorario);

module.exports = router;
