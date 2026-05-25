import React, { useState } from "react";
import dynamic from "next/dynamic";
import NoteFile from "@/components/siac/files/NotesFile"
import Mediacion from "./Medicion";
import { App } from 'antd';
import { errors } from "@/lib/helpers/errors/errorApi";
import { validarEmpty } from "@/lib/helpers/validate/validateEmpty";
import { validarDatosMedicion } from "@/lib/helpers/validate/validateMedicion";
import alerta from "@/components/general/alert/Alert";
import { construirPayloadCaso, handleCasoSuccess, registrarCaso } from "./casoService";

const Calendar = dynamic(() => import("@/components/general/calendar/CalendarDate"), {
    ssr: false,
});

const InfoAtencion = ({ insertStep, insertState, stateDir, stateBef, insertStateDir, insertStateBef }) => {
    //obtenemos la variable de mensaje que traemos de la instancia App
    const { message } = App.useApp();

    const [tipo, setTipo] = useState(0)
    const [info, setInfo] = useState({
        "office": 2,
        "user-requirement": "",
        "social_network": 3,
    })

    const [denuncia, setDenuncia] = useState({
        "denu_afecta_persona": false,
        "denu_afecta_comunidad": false,
        "denu_afecta_terceros": false,
        "denu_fecha_hechos": "",
        "denu_involucrados": "",
        "denu_instancia_popular": "",
        "denu_rif_instancia": "",
        "denu_ente_financiador": "",
        "denu_nombre_proyecto": "",
        "denu_monto_aprovado": 0
    })

    const [datos_medicion, setDatosMedicion] = useState({
        contraparte: {
            nombre_razon: "",
            ident_tipo: "V",
            ident_valor: "",
            correo: "",
            direccion: "",
            estado: "",
            municipio: "",
            pais: "1",
            parroquia: "",
            telefono: ""
        },
        tiene_apoderado: false,
        apoderado_solicitante: {
            ident_tipo: "V",
            ci: "",
            correo: "",
            direccion: "",
            estado: "",
            impre: "",
            municipio: "",
            nombres: "",
            pais: "1",
            parroquia: "",
            telefono: ""
        },
        tiene_apoderado_contraparte: false,
        apoderado_contraparte: {
            ident_tipo: "V",
            ci: "",
            correo: "",
            direccion: "",
            estado: "",
            impre: "",
            municipio: "",
            nombres: "",
            pais: "1",
            parroquia: "",
            telefono: ""
        },

    })

    const [fecha_hechos, setFecha] = useState("")

    const [involucrados, setInvolucrados] = useState(0)

    const [files, setFiles] = useState([

    ])

    const [erroresMedicion, setErroresMedicion] = useState({})

    const enviarArchivo = async (e) => {
        setFiles([
            ...files
        ])
    };

    const afectados = (e) => {
        const val = e.target.value

        switch (val) {
            case "1":
                setDenuncia({
                    ...denuncia,
                    "denu_afecta_persona": true,
                    "denu_afecta_comunidad": false,
                    "denu_afecta_terceros": false
                })
                break;
            case "2":
                setDenuncia({
                    ...denuncia,
                    "denu_afecta_persona": false,
                    "denu_afecta_comunidad": true,
                    "denu_afecta_terceros": false
                })
                break;
            case "3":
                setDenuncia({
                    ...denuncia,
                    "denu_afecta_persona": false,
                    "denu_afecta_comunidad": false,
                    "denu_afecta_terceros": true
                })
                break;

            default:
                break;
        }
    }

    const enviarForm = () => {
        if (info["user-requirement"] == "") {
            return alert("Debe indicar la descripción del caso", 2)
        }


        if (validarEmpty(stateBef, ["tipo_atend_id"]) === false) {
            return alert("Campos vacíos en el formulario Datos de Beneficiario (1)", 2)
        }

        if (validarEmpty(stateDir) === false) {
            return alert("Campos vacíos en el formulario Datos de Dirección (2)", 2)
        }

        const { ok, errores } = validarDatosMedicion(datos_medicion, stateBef.bandera_mediacion)

        setErroresMedicion(errores)

        if (!ok) {
            return
        }



        if (stateBef["bandera_denuncia"] == true && fecha_hechos == "") {
            return alert("Debe indicar la fecha de los hechos", 2)
        } else if (stateBef["bandera_denuncia"] == true) {
            setDenuncia({
                ...denuncia,
                "denu_fecha_hechos": fecha_hechos
            })
        }

        const excepciones = stateBef.bandera_mediacion ? ["tipo_atend_id"] : ["tipo_atend_id"];
        if (!validarEmpty(info, excepciones)) {
            return;
        }

        insertState({
            ...info
        })



        const data = construirPayloadCaso({
            info,
            stateBef,
            stateDir,
            denuncia,
            fecha_hechos,
            datos_medicion
        })

        registrarCaso(data)
            .then(respuesta => {
                handleCasoSuccess(respuesta, { insertStateDir, insertStateBef, files, insertStep })
            })
            .catch(error => {
                alerta.open({ type: "error", message: 'Se ha presentado un error, intente mas tarde.' })
            })



    }
    return (
        <form onSubmit={(e) => {
            e.preventDefault()
        }}>
            <div className="box animate__animated animate__fadeInRight animate__faster	">
                <div className="columns is-centered is-multiline">

                    {
                        stateBef["bandera_mediacion"] == true ?
                            <Mediacion state={datos_medicion} setState={setDatosMedicion} errors={erroresMedicion} />
                            : null
                    }
                    {
                        stateBef["bandera_denuncia"] == true ?
                            <React.Fragment>

                                <div className="column is-4">
                                    <label className="label">A quien afecta el hecho:</label>
                                    <p className="control">
                                        <span className="select">
                                            <select name="incolucrados" required onChange={afectados} >
                                                <option value="">---Seleccione un afectado---</option>
                                                <option value="1">Personal</option>
                                                <option value="2">Comunidad</option>
                                                <option value="2">Terceros</option>

                                            </select>
                                        </span>
                                    </p>
                                </div>

                                <div className="column is-8">
                                    <label className="label">Fecha de los hechos:</label>
                                    <div className="control">
                                        <Calendar name={"denu_fecha_hechos"} getDate={setFecha} />
                                    </div>
                                </div>

                                <div className="column is-12">
                                    <div className="field pb-4 mb-2">
                                        <label className="label">Existen Personas, Organismos o Instituciones Involucradas en los hechos</label>
                                        <p className="control">
                                            <span className="select">
                                                <select name="involucrados" required onChange={(e) => (
                                                    setInvolucrados(e.target.value)
                                                )} >
                                                    <option></option>
                                                    <option value="1">Si</option>
                                                    <option value="2">No</option>

                                                </select>
                                            </span>
                                        </p>
                                    </div>
                                </div>

                                {involucrados == 1 ?
                                    <React.Fragment>
                                        <div className="column is-12">
                                            <div className="control">
                                                <label className="label">Indique a los involucrados:</label>
                                                <textarea className="textarea" required name="denu_involucrados" value={denuncia.denu_involucrados} onChange={(e) => (
                                                    setDenuncia({
                                                        ...denuncia,
                                                        [e.target.name]: e.target.value
                                                    })
                                                )}></textarea>
                                            </div>
                                        </div>
                                        <div className="column is-4">
                                            <label className="label">Nombre de la instancia del Poder Popular</label>
                                            <div className="control has-icons-right pb-4 mb-2">
                                                <input className="input" type="text" required placeholder="Nombre" name="denu_instancia_popular" value={denuncia.denu_instancia_popular} onChange={(e) => (
                                                    setDenuncia({
                                                        ...denuncia,
                                                        [e.target.name]: e.target.value
                                                    })
                                                )} />
                                            </div>
                                        </div>
                                        <div className="column is-4">
                                            <label className="label">Rif</label>
                                            <div className="control has-icons-right pb-4 mb-2">
                                                <input className="input" type="text" placeholder="Rif" name="denu_rif_instancia" value={denuncia.denu_rif_instancia} onChange={(e) => (
                                                    setDenuncia({
                                                        ...denuncia,
                                                        [e.target.name]: e.target.value
                                                    })
                                                )} required />
                                            </div>
                                        </div>
                                        <div className="column is-4">
                                            <label className="label">Ente Financiador</label>
                                            <div className="control has-icons-right pb-4 mb-2">
                                                <input className="input" type="text" placeholder="Ente Financiador" name="denu_ente_financiador" value={denuncia.denu_ente_financiador} onChange={(e) => (
                                                    setDenuncia({
                                                        ...denuncia,
                                                        [e.target.name]: e.target.value
                                                    })
                                                )} required />
                                            </div>
                                        </div>
                                        <div className="column is-6">
                                            <label className="label">Nombre del Proyecto</label>
                                            <div className="control has-icons-right pb-4 mb-2">
                                                <input className="input" type="text" placeholder="Nombre del Proyecto" name="denu_nombre_proyecto" value={denuncia.denu_nombre_proyecto} onChange={(e) => (
                                                    setDenuncia({
                                                        ...denuncia,
                                                        [e.target.name]: e.target.value
                                                    })
                                                )} required />
                                            </div>
                                        </div>
                                        <div className="column is-6">
                                            <label className="label">Monto Aprobado</label>
                                            <div className="control has-icons-right pb-4 mb-2">
                                                <input className="input" type="number" name="denu_monto_aprovado" value={denuncia.denu_monto_aprovado} onChange={(e) => (
                                                    setDenuncia({
                                                        ...denuncia,
                                                        [e.target.name]: e.target.value
                                                    })
                                                )} required />
                                            </div>
                                        </div>
                                    </React.Fragment>
                                    : null}
                            </React.Fragment>
                            : null
                    }

                    <>
                        <div className="column is-12">
                            <div className="field">
                                <div className="control">
                                    <label className="label">Descripción</label>
                                    <textarea className="textarea" value={info["user-requirement"]} name="user-requirement" required onChange={(e) => (
                                        setInfo({
                                            ...info,
                                            [e.target.name]: e.target.value
                                        })
                                    )}></textarea>
                                </div>
                            </div>
                        </div>

                        <div className="column is-12">
                            <NoteFile enviarArchivo={enviarArchivo} message={message} files={files} setFiles={setFiles} fileType={["image/png", "image/jpeg", "application/pdf", "video/mp4", "audio/mpeg", "application/msword", "", "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"]} fileNameType=" PNG - JPG - PDF - MP4 - MP3 - WORD - EXCEL" />
                        </div>
                    </>



                    <div className="column is-12">
                        <button
                            type="button"
                            className="button is-fullwidth is-blue"
                            onClick={() => {
                                console.log("CLICK GUARDAR")
                                enviarForm()
                            }}
                        >
                            Guardar
                        </button>
                    </div>
                </div>
            </div>
        </form>
    )
}
export default InfoAtencion
