import * as usuarioService from '../services/usuarioService.js';

export const obtenerPerfil = async (req, res) => {
    try {
        const usuario = await usuarioService.obtenerPerfilUsuario(req.usuarioId);
        res.status(200).json(usuario);
    } catch(error) {
        const status = error.statusCode || 500;
        res.status(status).json({ error : error.message});
    }
};

export const actualizarPerfil = async (req, res) => {
    try {
        const usuario = await usuarioService.actualizarPerfilUsuario(req.usuarioId, req.body);
        res.status(200).json(usuario);
    } catch (error) {
        const status = error.statusCode || 500;
        res.status(status).json({ error: error.message });
    }
};

