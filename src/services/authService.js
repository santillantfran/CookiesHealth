import bcrypt from "bcryptjs";
import jwt from 'jsonwebtoken';
import * as usuarioRepository from '../repositories/usuarioRepository.js';

export const registrarUsuario = async ({ nombre, email, password }) => {
    const usuarioExistente = await usuarioRepository.buscarPorEmail(email);
    if (usuarioExistente) {
        const error = new Error('El email ya esta registrado');
        error.statusCode= 400;
        throw error;
    }

    const salt = await bcrypt.genSalt(10);
    const passwordEncriptada = await bcrypt.hash(password, salt);

    const nuevoUsuario = await usuarioRepository.crear({
        nombre,
        email,
        password: passwordEncriptada
    });

    const token = generarToken(nuevoUsuario._id);

    return {
        token,
        usuario: {
            id: nuevoUsuario._id,
            nombre: nuevoUsuario.nombre,
            email: nuevoUsuario.email
        }
    };
};

export const loginUsuario = async ({ email, password }) => {
    const usuario = await usuarioRepository.buscarPorEmail(email);
    if(!usuario) {
        const error = new Error('Credenciales invalidas');
        error.statusCode = 401;
        throw error;
    }

    const passwordValida = await bcrypt.compare(password, usuario.password);
    if(!passwordValida) {
        const error = new Error('Credenciales invalidas');
        error.statusCode= 401;
        throw error;
    }

    const token = generarToken(usuario._id);

    return {
        token,
        usuario: {
            id: usuario._id,
            nombre: usuario.nombre,
            email: usuario.email
        }
    };
};

const generarToken = (usuarioId) => {
    return jwt.sign({ id: usuarioId }, process.env.JWT_SECRET, {
        expiresIn: '7d'
    });
};

