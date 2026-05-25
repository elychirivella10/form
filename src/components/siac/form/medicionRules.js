export const reglasDatosMedicion = {
    contraparte: {
        nombre_razon: { required: true, label: "Nombre / Razón social de la contraparte" },
        ident_tipo: { required: true, label: "Tipo de documento de la contraparte" },
        ident_valor: { required: true, label: "Identificación de la contraparte" },
        telefono: { required: true, label: "Teléfono de la contraparte" },
        correo: { required: true, label: "Correo de la contraparte", type: "email" },
        estado: { required: true, label: "Estado de la contraparte" },
        municipio: { required: true, label: "Municipio de la contraparte" },
        parroquia: { required: true, label: "Parroquia de la contraparte" },
        direccion: { required: true, label: "Dirección completa de la contraparte" }
    },
    apoderado_solicitante: {
        ci: { required: true, label: "Cédula del apoderado" },
        nombres: { required: true, label: "Nombres y apellidos del apoderado" },
        telefono: { required: true, label: "Teléfono del apoderado" },
        correo: { required: true, label: "Correo del apoderado", type: "email" }
    },

    apoderado_contraparte: {
        ci: { required: true, label: "Cédula del apoderado de la contraparte" },
        nombres: { required: true, label: "Nombres y apellidos del apoderado de la contraparte" },
        telefono: { required: true, label: "Teléfono del apoderado de la contraparte" },
        correo: { required: true, label: "Correo del apoderado de la contraparte", type: "email" }
    }
}

