
const Empleado = require('../models/Empleado');
const Usuario = require('../models/Usuario');

// Listar empleados
const listarEmpleados = async (req, res) => {
    try {
        const empleados = await Empleado.findAll({
            order: [['id_empleado', 'ASC']]
        });

        res.status(200).json(empleados);

    } catch (error) {
        res.status(500).json({
            mensaje: 'Error al listar empleados',
            error: error.message
        });
    }
};

// Registrar empleado
const crearEmpleado = async (req, res) => {
    try {
        const { id_usuario, especialidad } = req.body;

        if (!id_usuario || !especialidad?.trim()) {
            return res.status(400).json({
                mensaje: 'El usuario y la especialidad son obligatorios'
            });
        }

        const usuario = await Usuario.findByPk(id_usuario);

        if (!usuario || !usuario.estado) {
            return res.status(404).json({
                mensaje: 'El usuario no existe o está inactivo'
            });
        }

        const empleadoExistente = await Empleado.findOne({
            where: { id_usuario }
        });

        if (empleadoExistente) {
            return res.status(409).json({
                mensaje: 'Este usuario ya está registrado como empleado'
            });
        }

        const empleado = await Empleado.create({
            id_usuario,
            especialidad: especialidad.trim(),
            activo: true
        });

        res.status(201).json({
            mensaje: 'Empleado registrado correctamente',
            empleado
        });

    } catch (error) {
        res.status(500).json({
            mensaje: 'Error al registrar empleado',
            error: error.message
        });
    }
};

// Actualizar empleado
const actualizarEmpleado = async (req, res) => {
    try {
        const { id } = req.params;
        const { id_usuario, especialidad } = req.body;

        const empleado = await Empleado.findByPk(id);

        if (!empleado) {
            return res.status(404).json({
                mensaje: 'Empleado no encontrado'
            });
        }

        if (!especialidad?.trim()) {
            return res.status(400).json({
                mensaje: 'La especialidad es obligatoria'
            });
        }

        if (id_usuario !== undefined &&
            Number(id_usuario) !== empleado.id_usuario) {

            const usuario = await Usuario.findByPk(id_usuario);

            if (!usuario || !usuario.estado) {
                return res.status(404).json({
                    mensaje: 'El usuario no existe o está inactivo'
                });
            }

            const duplicado = await Empleado.findOne({
                where: { id_usuario }
            });

            if (duplicado) {
                return res.status(409).json({
                    mensaje: 'El usuario ya pertenece a otro empleado'
                });
            }

            empleado.id_usuario = id_usuario;
        }

        empleado.especialidad = especialidad.trim();

        await empleado.save();

        res.status(200).json({
            mensaje: 'Empleado actualizado correctamente',
            empleado
        });

    } catch (error) {
        res.status(500).json({
            mensaje: 'Error al actualizar empleado',
            error: error.message
        });
    }
};

// Desactivar empleado
const desactivarEmpleado = async (req, res) => {
    try {
        const empleado = await Empleado.findByPk(req.params.id);

        if (!empleado) {
            return res.status(404).json({
                mensaje: 'Empleado no encontrado'
            });
        }

        empleado.activo = false;
        await empleado.save();

        res.status(200).json({
            mensaje: 'Empleado desactivado correctamente'
        });

    } catch (error) {
        res.status(500).json({
            mensaje: 'Error al desactivar empleado',
            error: error.message
        });
    }
};

module.exports = {
    listarEmpleados,
    crearEmpleado,
    actualizarEmpleado,
    desactivarEmpleado
};
