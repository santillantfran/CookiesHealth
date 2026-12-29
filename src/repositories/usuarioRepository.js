import Usuario from '../models/Usuario.js';

export const buscarPorEmail = async (email) => {
    return await Usuario.findOne({ email });
};

export const buscarPorId = async (id) => {
    return await Usuario.findById(id).select('-password');
};

export const crear = async (datosUsuario) => {
    const nuevoUsuario = new Usuario(datosUsuario);
    return await nuevoUsuario.save();
};

export const actualizarPorId = async (id, datos) => {
    return await Usuario.findByIdAndUpdate(id, datos, {
        new: true,
        runValidators: true,
    }).select('-password');
};