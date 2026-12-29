import mongoose, { mongo } from "mongoose";

const usuarioSchema = new mongoose.Schema(
    {
        nombre: {
            type: String,
            required: true,
            trim: true
        },
        email: {
            type: String,
            required:true,
            unique: true,
            lowercase: true,
            trim: true
        },
        password: {
            type: String,
            required: true
        },
        peso: {
            type: Number, default: null
        },
        altura: {
            type: Number, default: null
        },
        edad: { type: Number, default: null},
        sexo: {
            type: String,
            enum: ['masculino', 'femenino'],
            default: null,
        },
        nivelActividad: {
            type: String,
            enum: ['sedentario','ligero','moderado','activo'],
            default:null,
        },
        objetivo: {
            type: String,
            enum: ['deficit','mantenimiento','superavit'],
            default: null,
        },
        metaCalorias: {
            type: Number,
            default: null,
        },
        metaProteina: {
            type: Number,
            default: null,
        },
    },
    {
        timestamps: true
    }
);

export default mongoose.model('Usuario', usuarioSchema);