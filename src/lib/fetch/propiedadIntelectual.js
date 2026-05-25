
import axios from "axios";
import { rutaAxios } from "@/lib/helpers/axios/variablesGoblales";
import { errors } from "../helpers/errors/errorApi";

export const listarPropiedadIntelectual = async (message) => {
  try {
    const response = await axios.get(`${rutaAxios}Listar_Propiedad_Intelectual`);
    return response.data.slice(1);
  } catch (error) {
    errors(error, message);
  }
};
