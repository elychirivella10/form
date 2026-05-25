import $ from "jquery";
import axios from "axios";
import moment from "moment";
import { rutaAxios } from "@/lib/helpers/axios/variablesGoblales";
import alerta from "@/components/general/alert/Alert";

export const registrarCaso = (data) => {
    return $.ajax({
        method: "POST",
        url: `${rutaAxios}registrarCaso`,
        headers: {
            'Authorization': '34a698892c5aea5d5683176ce5256b8c'
        },
        data: { data },
        // Añade esto para ver la respuesta en la consola
        success: function (response) {
            console.log("Respuesta del servidor (registrarCaso):", response);
        },
        error: function (error) {
            console.error("Error en registrarCaso:", error);
        }
    })
}

export const construirPayloadCaso = ({ info, stateBef, stateDir, denuncia, fecha_hechos, datos_medicion }) => {
    let data = {}

    if (stateBef.bandera_denuncia == true) {
        data = {
            ...info,
            ...stateBef,
            ...denuncia,
            "denu_fecha_hechos": fecha_hechos,
            ...stateDir
        }
    } else {
        data = {
            ...info,
            ...stateBef,
            ...stateDir
        }
    }

    if (stateBef.bandera_mediacion == true) {
        data = {
            ...data,
            datos_medicion: datos_medicion
        }
    }

    return data
}

const subirArchivosCaso = (files, idcaso) => {
    if (!files || files.length === 0) return

    const formData = new FormData()

    files.forEach(f => {
        formData.append("archivo", f.originFileObj)
        formData.append("id_caso_pdf", idcaso)
        $.ajax({
            method: "POST",
            url: `${rutaAxios}upload`,
            processData: false,
            contentType: false,
            headers: {
                'Authorization': '34a698892c5aea5d5683176ce5256b8c'
            },
            data: formData
        })
    })
}

export const handleCasoSuccess = (data, { insertStateDir, insertStateBef, files, insertStep }) => {
    if (!data.idcaso) return

    axios.get(`${rutaAxios}enviar_correo_portal/${data.idcaso}/1`)
    insertStateDir({
        "direccion": "No aplica",
        "state": 0,
        "county": 0,
        "town": 0,
        "country": 1
    })
    insertStateBef({
        "date-entry": moment().format('YYYY-MM-DD'),
        "person-id": "",
        "person-name": "",
        "person-lastname": "",
        "telephone": "",
        "nacionalidad": "V",
        "idusuopr": 19,
        "sexo": 0,
        "tipo-atencion-usu": 0,
        "tipo_atend_id": 1,
        "pi-type": 1,
        "ente_adscrito": 1,
        "bandera_denuncia": false,
        "bandera_cgr": false,
        "tipo_beneficiario": 1,
        "correo": ""
    })
    alerta.open({ type: "success", message: 'Se ha agregado el caso correctamente' })
    subirArchivosCaso(files, data.idcaso)
    insertStep(1)
}
