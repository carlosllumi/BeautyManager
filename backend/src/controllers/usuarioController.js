
const bcrypt = require('bcrypt');
const Usuario = require('../models/Usuario');

// Listar usuarios activos con rol CLIENTE
const listarUsuariosClientes = async (req, res) => {
    try {
        const usuarios = await Usuario.findAll({
            attributes: ['id_usuario', 'nombre', 'correo'],
            where: {
                id_rol: 2,
                estado: true
            },
            order: [['nombre', 'ASC']]
        });

        res.status(200).json(usuarios);

    } catch (error) {
        res.status(500).json({
            mensaje: 'Error al listar usuarios clientes',
            error: error.message
        });
    }
};

// Listar usuarios activos con rol ESTILISTA
const listarUsuariosEstilistas = async (req, res) => {
    try {
        const usuarios = await Usuario.findAll({
            attributes: ['id_usuario', 'nombre', 'correo'],
            where: {
                id_rol: 3,
                estado: true
            },
            order: [['nombre', 'ASC']]
        });

        res.status(200).json(usuarios);

    } catch (error) {
        res.status(500).json({
            mensaje: 'Error al listar estilistas',
            error: error.message
        });
    }
};

// Registrar usuario con rol ESTILISTA
const crearUsuarioEstilista = async (req, res) => {
    try {
        const { nombre, correo, clave } = req.body;

        if (!nombre?.trim() || !correo?.trim() || !clave) {
            return res.status(400).json({
                mensaje: 'Nombre, correo y contraseña son obligatorios'
            });
        }

        if (clave.length < 8) {
            return res.status(400).json({
                mensaje: 'La contraseña debe tener al menos 8 caracteres'
            });
        }

        const correoNormalizado = correo.trim().toLowerCase();

        const existente = await Usuario.findOne({
            where: { correo: correoNormalizado }
        });

        if (existente) {
            return res.status(409).json({
                mensaje: 'Este correo ya se encuentra registrado'
            });
        }

        const clave_hash = await bcrypt.hash(clave, 10);

        const usuario = await Usuario.create({
            id_rol: 3,
            nombre: nombre.trim(),
            correo: correoNormalizado,
            clave_hash,
            estado: true
        });

        res.status(201).json({
            mensaje: 'Usuario estilista registrado correctamente',
            usuario: {
                id_usuario: usuario.id_usuario,
                nombre: usuario.nombre,
                correo: usuario.correo,
                id_rol: usuario.id_rol,
                estado: usuario.estado
            }
        });

    } catch (error) {
        res.status(500).json({
            mensaje: 'Error al registrar usuario estilista',
            error: error.message
        });
    }
};

module.exports = {
    listarUsuariosClientes,
    listarUsuariosEstilistas,
    crearUsuarioEstilista
};
