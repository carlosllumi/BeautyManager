
const Horario = require('../models/Horario');
const Empleado = require('../models/Empleado');

// LISTAR HORARIOS
const listarHorarios = async (req, res) => {
    try {
        const horarios = await Horario.findAll({
            order: [
                ['dia_semana', 'ASC'],
                ['hora_inicio', 'ASC']
            ]
        });

        res.status(200).json(horarios);

    } catch (error) {
        res.status(500).json({
            mensaje: 'Error al listar horarios',
            error: error.message
        });
    }
};

// REGISTRAR HORARIO
const crearHorario = async (req, res) => {
    try {
        const {
            id_empleado,
            dia_semana,
            hora_inicio,
            hora_fin
        } = req.body;

        if (
            !id_empleado ||
            dia_semana === undefined ||
            !hora_inicio ||
            !hora_fin
        ) {
            return res.status(400).json({
                mensaje: 'Todos los campos son obligatorios'
            });
        }

        if (
            !Number.isInteger(Number(dia_semana)) ||
            Number(dia_semana) < 1 ||
            Number(dia_semana) > 7
        ) {
            return res.status(400).json({
                mensaje: 'El día debe estar entre 1 y 7'
            });
        }

        if (hora_inicio >= hora_fin) {
            return res.status(400).json({
                mensaje: 'La hora de inicio debe ser anterior a la hora de fin'
            });
        }

        const empleado = await Empleado.findByPk(id_empleado);

        if (!empleado || !empleado.activo) {
            return res.status(404).json({
                mensaje: 'El empleado no existe o está inactivo'
            });
        }

        const existente = await Horario.findOne({
            where: {
                id_empleado,
                dia_semana,
                activo: true
            }
        });

        if (existente) {
            const cruza =
                hora_inicio < existente.hora_fin &&
                hora_fin > existente.hora_inicio;

            if (cruza) {
                return res.status(409).json({
                    mensaje: 'El horario se cruza con otro horario registrado'
                });
            }
        }

        const horario = await Horario.create({
            id_empleado,
            dia_semana,
            hora_inicio,
            hora_fin,
            activo: true
        });

        res.status(201).json({
            mensaje: 'Horario registrado correctamente',
            horario
        });

    } catch (error) {
        res.status(500).json({
            mensaje: 'Error al registrar horario',
            error: error.message
        });
    }
};

// ACTUALIZAR HORARIO
const actualizarHorario = async (req, res) => {
    try {
        const { id } = req.params;

        const horario = await Horario.findByPk(id);

        if (!horario) {
            return res.status(404).json({
                mensaje: 'Horario no encontrado'
            });
        }

        const {
            id_empleado,
            dia_semana,
            hora_inicio,
            hora_fin
        } = req.body;

        const empleadoId = id_empleado ?? horario.id_empleado;
        const dia = dia_semana ?? horario.dia_semana;
        const inicio = hora_inicio ?? horario.hora_inicio;
        const fin = hora_fin ?? horario.hora_fin;

        if (
            !Number.isInteger(Number(dia)) ||
            Number(dia) < 1 ||
            Number(dia) > 7 ||
            inicio >= fin
        ) {
            return res.status(400).json({
                mensaje: 'Verifica el día y las horas ingresadas'
            });
        }

        const empleado = await Empleado.findByPk(empleadoId);

        if (!empleado || !empleado.activo) {
            return res.status(404).json({
                mensaje: 'El empleado no existe o está inactivo'
            });
        }

        const horarios = await Horario.findAll({
            where: {
                id_empleado: empleadoId,
                dia_semana: dia,
                activo: true
            }
        });

        const cruza = horarios.some(h =>
            h.id_horario !== horario.id_horario &&
            inicio < h.hora_fin &&
            fin > h.hora_inicio
        );

        if (cruza) {
            return res.status(409).json({
                mensaje: 'El horario se cruza con otro horario registrado'
            });
        }

        await horario.update({
            id_empleado: empleadoId,
            dia_semana: dia,
            hora_inicio: inicio,
            hora_fin: fin
        });

        res.status(200).json({
            mensaje: 'Horario actualizado correctamente',
            horario
        });

    } catch (error) {
        res.status(500).json({
            mensaje: 'Error al actualizar horario',
            error: error.message
        });
    }
};

// DESACTIVAR HORARIO
const desactivarHorario = async (req, res) => {
    try {
        const horario = await Horario.findByPk(req.params.id);

        if (!horario) {
            return res.status(404).json({
                mensaje: 'Horario no encontrado'
            });
        }

        await horario.update({
            activo: false
        });

        res.status(200).json({
            mensaje: 'Horario desactivado correctamente'
        });

    } catch (error) {
        res.status(500).json({
            mensaje: 'Error al desactivar horario',
            error: error.message
        });
    }
};

module.exports = {
    listarHorarios,
    crearHorario,
    actualizarHorario,
    desactivarHorario
};
