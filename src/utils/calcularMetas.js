const MULTIPLICADORES_ACTIVIDAD = {
    sedentario: 1.2,
    ligero: 1.375,
    moderado: 1.55,
    activo: 1.725,
};

export const calcularMetas = ({ peso, altura, edad, sexo, nivelActividad, objetivo}) => {
    // Uso de la formula Mifflin-St Jeor (Tasa Metabolica Basal)
    const base = 10 * peso + 6.25 * altura - 5 * edad;
    // Segun el sexo, se le agrega una variante a la formula(+5 en hombres, -161 en mujeres)
    const tmb = sexo === 'masculino' ? base + 5 : base -161;

    // Calorias de mantenimiento(se multiplica la formula por la actividad)
    const mantenimiento = tmb * MULTIPLICADORES_ACTIVIDAD[nivelActividad];

    // Ajustes segun objetivo del usuario
    let metaCalorias= mantenimiento;
    let gramosProteinaporKg = 1.8;

    if(objetivo === 'superavit') {
        metaCalorias= mantenimiento + 300;
        gramosProteinaporKg = 1.8;
    } else if(objetivo === 'deficit'){
        metaCalorias= mantenimiento - 400;
        gramosProteinaporKg = 2.0;    
    }

    return{
        metaCalorias: Math.round(metaCalorias),
        metaProteina: Math.round(peso * gramosProteinaporKg),
    };
};