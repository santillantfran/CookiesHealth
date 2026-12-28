import * as authService from '../services/authService.js';

export const registrar = async (req, res) => {
    try {
        const resultado = await authService.registrarUsuario(req.body);
        res.status(201).json(resultado);
    } catch (error) {
        const status = error.statusCode || 500;
        res.status(status).json({ error: error.message });
    }
};

export const login = async (req , res) => {
    try {
        const resultado = await authService.loginUsuario(req.body);
        res.status(200).json(resultado);
    } catch (error) {
        const status= error.statusCode || 500;
        res.status(status).json({ error: error.message });
    }
};

export const obtenerPerfil = (req, res) => {
    res.status(200).json({
        mensaje: 'Acceso autorizado',
        usuarioId: req.usuarioId,
    });
};