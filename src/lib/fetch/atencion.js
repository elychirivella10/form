import { rutaAxios } from "../helpers/axios/variablesGoblales";

export const tiposAtencionPermitidos = ["Sugerencia", "Queja", "Reclamo", "Denuncia", "Mediacion"];

export const fetchTiposAtencion = async (message) => {
  try {
    const response = await fetch(`${rutaAxios}/Listar_Tipo_Atencion`);
    if (!response.ok) {
      throw new Error('Error al obtener los tipos de atención');
    }
    const data = await response.json();
    return data;
  } catch (error) {
    console.error(error);
    errors(error, message)
    return [];
  }
};

export const organizaciones = [
  {
    "org_id": "1",
    "org_nombre": "N/A",
    "borrado": "Activo"
  },
  {
    "org_id": "2",
    "org_nombre": "Concejo Comunales",
    "borrado": "Activo"
  },
  {
    "org_id": "3",
    "org_nombre": "Comunas",
    "borrado": "Activo"
  }
];