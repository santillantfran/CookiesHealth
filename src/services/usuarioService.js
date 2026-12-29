import * as usuarioRepository from '../repositories/usuarioRepository.js';
import { calcularMetas } from '../utils/calcularMetas.js';

export const obtenerPerfilUsuario = async (usuarioId) => {
    const usuario = await usuarioRepository.buscarPorId(usuarioId);
    if(!usuario){
        const error = new Error ('Usuario no encontrado');
        error.statusCode = 404;
        throw error;
    }
    return usuario;
};

export const actualizarPerfilUsuario = async (usuarioId, datos) => {
    const { peso, altura, edad, sexo, nivelActividad, objetivo } = datos;

    if (!peso || !altura || !edad || !sexo || !nivelActividad || !objetivo) {
        const error = new Error('Faltan datos para calcular tus metas nutricionales');
        error.statusCode = 400;
        throw error;
    }

    const { metaCalorias, metaProteina } = calcularMetas({
        peso,
        altura,
        edad,
        sexo,
        nivelActividad,
        objetivo,
    });

    const datosActualizados = {
        peso,
        altura,
        edad,
        sexo,
        nivelActividad,
        objetivo,
        metaCalorias,
        metaProteina,
    };

    const usuarioActualizado = await usuarioRepository.actualizarPorId(
        usuarioId,
        datosActualizados
    );

    if(!usuarioActualizado) {
        const error = new Error('Usuario no encontrado');
        error.statusCode = 404;
        throw error;
    }

    return usuarioActualizado;
};