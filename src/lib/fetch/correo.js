import axios from "axios"
import { rutaAxios } from "@/lib/helpers/axios/variablesGoblales"

export async function setCorreo(id) {
    const res = await axios.get(`${rutaAxios}enviar_correo_portal/${id}/2`)
    const data = res.data
    return data
}