import { reglasDatosMedicion } from "@/components/siac/form/medicionRules";

const isEmpty = (value) => {
    if (value === null || value === undefined) return true
    if (typeof value === "string" && value.trim() === "") return true
    return false
}

const isValidEmail = (value) => {
    if (isEmpty(value)) return false
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    return regex.test(value)
}

export const validarDatosMedicion = (datos_medicion, bandera_mediacion) => {
    if (!bandera_mediacion) {
        return { ok: true, errores: {} }
    }

    const errores = {}

    const validarSeccion = (nombreSeccion, datosSeccion, reglasSeccion) => {
        if (!reglasSeccion) return
        if (!datosSeccion) datosSeccion = {}

        Object.keys(reglasSeccion).forEach((campo) => {
            const regla = reglasSeccion[campo]
            const valor = datosSeccion[campo]

            if (regla.required && isEmpty(valor)) {
                if (!errores[nombreSeccion]) errores[nombreSeccion] = {}
                errores[nombreSeccion][campo] = `${regla.label} es obligatorio`
                return
            }

            if (regla.type === "email" && !isEmpty(valor) && !isValidEmail(valor)) {
                if (!errores[nombreSeccion]) errores[nombreSeccion] = {}
                errores[nombreSeccion][campo] = `${regla.label} no es válido`
            }
        })
    }

    validarSeccion("contraparte", datos_medicion.contraparte, reglasDatosMedicion.contraparte)

    if (datos_medicion.tiene_apoderado) {
        validarSeccion(
            "apoderado_solicitante",
            datos_medicion.apoderado_solicitante,
            reglasDatosMedicion.apoderado_solicitante
        )
    }

    if (datos_medicion.tiene_apoderado_contraparte) {
        validarSeccion(
            "apoderado_contraparte",
            datos_medicion.apoderado_contraparte,
            reglasDatosMedicion.apoderado_contraparte
        )
    }



    const ok = Object.keys(errores).length === 0

    return { ok, errores }
}
