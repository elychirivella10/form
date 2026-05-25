import React, { useState, useEffect } from "react";
import Buscar from "./Buscar";
import TipoAtencion from "./tipoAtencion";
import { validarEmpty } from "@/lib/helpers/validate/validateEmpty";
import moment from "moment";
import Modal from "@/components/general/modal/Modal";
//Instancia de app de antd, para usar componentes si colocar manualmente la configuracion
import { App } from 'antd';
import { validateNumber } from "@/lib/helpers/validate/validateNumber";
import { aloneLetter } from "@/lib/helpers/validate/validateForm";
import TypeDescription from "@/components/general/modal/ContentTypeDescription";
import { fetchTiposAtencion, organizaciones, tiposAtencionPermitidos } from "@/lib/fetch/atencion";
import { listarPropiedadIntelectual } from "@/lib/fetch/propiedadIntelectual";
import { getAtencionSideEffects } from "@/lib/helpers/atencion/atencionEffects";


const InfoBeneficiario = ({ insertStep, insertState, stateBef, insertStepApp }) => {

    //obtenemos la variable de mensaje que traemos de la instancia App
    const { message } = App.useApp();

    const [info, setInfo] = useState({
        "date-entry": moment().format('YYYY-MM-DD'),
        "person-id": "",
        "person-name": "",
        "person-lastname": "",
        "telephone": "",
        "nacionalidad": "V",
        "idusuopr": 19,
        "edad": "",
        "fecha_nacimiento": "",
        "profesion": "",
        "sexo": 0,
        "tipo-atencion-usu": 0,
        "tipo_atend_id": 1,
        "pi-type": "",
        "ente_adscrito": 1,
        "bandera_denuncia": false,
        "bandera_mediacion": false,
        "bandera_cgr": false,
        "tipo_beneficiario": 1,
        "correo": "",
        "caso_org_id": 1,
    })

    const [banderaOrganismo, setBanderaOrganismo] = useState(false);
    const [showPiTypeSelect, setShowPiTypeSelect] = useState(false);

    const [tiposAtencion, setTiposAtencion] = useState([]);
    const [propiedadIntelectualOptions, setPropiedadIntelectualOptions] = useState([]);

    useEffect(() => {
        const fetchPropiedadIntelectual = async () => {
            const data = await listarPropiedadIntelectual(message);
            if (data) {
                setPropiedadIntelectualOptions(data);
            }
        };
        fetchPropiedadIntelectual();
    }, []);

    const handleText = async (e) => {
        const valid = aloneLetter(e, message)
        if (valid) {
            setInfo({
                ...info,
                [e.target.name]: e.target.value
            })
        }
    }

    const handleNumberPhone = (e) => {
        const valid = validateNumber(e.target.value, 11, message)
        if (valid) {
            setInfo({
                ...info,
                [e.target.name]: e.target.value
            })
        }
    }
    const handleNumberAge = (e) => {
        const valid = validateNumber(e.target.value, 3, message)
        if (valid) {
            setInfo({
                ...info,
                [e.target.name]: e.target.value
            })
        }
    }

    const handleNumberIdentification = (e) => {
        const valid = validateNumber(e.target.value, 8, message)
        if (valid) {
            setInfo({
                ...info,
                [e.target.name]: e.target.value
            })
        }
    }

    useEffect(() => {
        setInfo({
            ...stateBef
        })
    }, [stateBef])

    useEffect(() => {
        const fetchData = async () => {
            const data = await fetchTiposAtencion(message);
            if (data) {
                setTiposAtencion(
                    data.filter(t => tiposAtencionPermitidos.includes(t.tipo_aten_nombre))
                );
            } else {
                setTiposAtencion([]);
            }
        };
        fetchData();
    }, [message]);

    useEffect(() => {
        const selectedId = info["tipo-atencion-usu"];
        if (selectedId) {
            const { showPiTypeSelect, showOrganismo } = getAtencionSideEffects(selectedId, tiposAtencion);
            setShowPiTypeSelect(showPiTypeSelect);
            setBanderaOrganismo(showOrganismo);
        }
    }, [info["tipo-atencion-usu"], tiposAtencion]);


    return (
        <React.Fragment>

            <Buscar state={info} setState={setInfo} />
            <form onSubmit={(e) => {
                e.preventDefault()
            }}>
                <Modal show={true} closeable={true}>
                    <TypeDescription insertStepApp={insertStepApp} info={info} setInfo={setInfo} tiposAtencion={tiposAtencion} />
                </Modal>


                <div className="box animate__animated animate__fadeInRight animate__faster">
                    <div className="columns is-centered is-multiline">
                        <div className="column is-4">
                            <label className="label">Nombres</label>
                            <div className="control has-icons-right pb-4 is-expanded">
                                <input className="input" type="text" required placeholder="Nombre" value={info["person-name"]} name="person-name" onChange={handleText} />
                                <span className="icon is-small is-right">
                                    <i className="fas fa-user"></i>
                                </span>
                            </div>
                        </div>
                        <div className="column is-4">
                            <label className="label">Apellido</label>
                            <div className="control has-icons-right pb-4 is-expanded">
                                <input className="input" type="text" placeholder="Apellido" name="person-lastname" required value={info["person-lastname"]} onChange={handleText} />
                                <span className="icon is-small is-right">
                                    <i className="fas fa-user"></i>
                                </span>
                            </div>
                        </div>
                        <div className="column is-4">
                            <label className="label">Identificación</label>
                            <div className="field has-addons pb-4 mb-2">
                                <p className="control">
                                    <span className="select">
                                        <select name="nacionalidad" value={info["nacionalidad"]} required onChange={(e) => (
                                            setInfo({
                                                ...info,
                                                [e.target.name]: e.target.value
                                            })
                                        )}>
                                            <option value="V">V</option>
                                            <option value="E">E</option>
                                            <option value="J">J</option>
                                            <option value="G">G</option>
                                        </select>
                                    </span>
                                </p>
                                <p className="control is-expanded has-icons-right">
                                    <input className="input" type="text" placeholder="Identificación" maxLength={10} required name="person-id" value={info["person-id"]} onChange={handleNumberIdentification} />
                                    <span className="icon is-small is-right">
                                        <i className="fas fa-passport"></i>
                                    </span>
                                </p>
                            </div>
                        </div>
                        <div className="column is-6">
                            <div className="field pb-4 mb-2">
                                <label className="label">Género</label>
                                <p className="control">
                                    <span className="select">
                                        <select name="sexo" value={info.sexo} required onChange={(e) => (
                                            setInfo({
                                                ...info,
                                                [e.target.name]: e.target.value
                                            })
                                        )}>
                                            <option value="">---Seleccione una Género---</option>
                                            <option value="1">Masculino</option>
                                            <option value="2">Femenino</option>
                                        </select>
                                    </span>
                                </p>
                            </div>
                        </div>
                        <div className="column is-6">
                            <div className="field pb-4 mb-2">
                                <label className="label">Tipo de Descripción</label>
                                <p className="control">
                                    <span className="select" name="id_tipo_atencion">
                                        <select
                                            name="tipo-atencion-usu"
                                            required
                                            value={info["tipo-atencion-usu"]}
                                            onChange={(e) => {
                                                const selectedId = e.target.value;
                                                const banderaDe = selectedId == 5 ? true : null;
                                                const banderaMediacion = selectedId == 23 ? true : null;
                                                selectedId == 7 ? insertStepApp(2) : null;

                                                setInfo({
                                                    ...info,
                                                    [e.target.name]: selectedId,
                                                    "bandera_denuncia": banderaDe,
                                                    "bandera_mediacion": banderaMediacion
                                                });
                                            }}
                                        >
                                            <option value="">---Seleccione una Descripción</option>
                                            {tiposAtencion.map(tipo => (
                                                <option key={tipo.tipo_aten_id} value={tipo.tipo_aten_id}>
                                                    {tipo.tipo_aten_nombre}
                                                </option>
                                            ))}
                                            <option value="7">Audiencia</option>
                                        </select>
                                    </span>
                                </p>
                            </div>
                        </div>
                        {banderaOrganismo && (
                            <div className="column is-6">
                                <div className="field pb-4 mb-2">
                                    <label className="label">Organización</label>
                                    <p className="control">
                                        <span className="select">
                                            <select
                                                name="caso_org_id"
                                                value={info["caso_org_id"]}
                                                onChange={e =>
                                                    setInfo({
                                                        ...info,
                                                        [e.target.name]: e.target.value
                                                    })
                                                }
                                                required
                                            >
                                                <option value="">---Seleccione una Organización</option>
                                                {organizaciones.map(org => (
                                                    <option key={org.org_id} value={org.org_id}>
                                                        {org.org_nombre}
                                                    </option>
                                                ))}
                                            </select>
                                        </span>
                                    </p>
                                </div>
                            </div>
                        )}
                        <div className="column is-6">
                            <label className="label">Teléfono</label>
                            <div className="control has-icons-right pb-4 mb-2">
                                <input className="input" type="text" placeholder="0412019912" required value={info["telephone"]} name="telephone" onChange={handleNumberPhone} />
                                <span className="icon is-small is-right">
                                    <i className="fas fa-phone"></i>
                                </span>
                            </div>
                        </div>
                        <div className="column is-6">
                            <label className="label">Correo</label>
                            <div className="control has-icons-right pb-4">
                                <input className="input" type="email" placeholder="Correo" required name="correo" value={info["correo"]} onChange={(e) => (
                                    setInfo({
                                        ...info,
                                        [e.target.name]: e.target.value
                                    })
                                )} />
                                <span className="icon is-small is-right">
                                    <i className="fas fa-envelope"></i>
                                </span>
                            </div>
                        </div>
                        <div className="column is-4">
                            <label className="label">Edad</label>
                            <div className="control has-icons-right pb-4 mb-2">
                                <input className="input" type="text" placeholder="Edad" required value={info["edad"]} name="edad" onChange={handleNumberAge} />
                                <span className="icon is-small is-right">
                                    <i className="fa-solid fa-9"></i>
                                </span>
                            </div>
                        </div>
                        <div className="column is-4">
                            <label className="label">Fecha de Nacimiento</label>
                            <div className="control has-icons-right pb-4 mb-2">
                                <input className="input" type="date" placeholder="Fecha de Nacimiento" required value={info["fecha_nacimiento"]} name="fecha_nacimiento" onChange={(e) => (
                                    setInfo({
                                        ...info,
                                        ['fecha_nacimiento']: e.target.value
                                    })
                                )} />
                                <span className="icon is-small is-right">
                                    <i className="fa-solid fa-calendar"></i>
                                </span>
                            </div>
                        </div>
                        <div className="column is-4">
                            <label className="label">Profesión</label>
                            <div className="control has-icons-right pb-4 mb-2">
                                <input className="input" type="text" placeholder="Profesión" required value={info["profesion"]} name="profesion" onChange={handleText} />
                                <span className="icon is-small is-right">
                                    <i className="fa-solid fa-briefcase"></i>
                                </span>
                            </div>
                        </div>
                        {showPiTypeSelect && (
                            <div className="column is-12">
                                <div className="field">
                                    <label className="label">Tipo de Propiedad Intelectual</label>
                                    <div className="control">
                                        <div className='select is-fullwidth'>
                                            <select
                                                value={info['pi-type']}
                                                name="pi-type"
                                                required
                                                onChange={(e) => setInfo({ ...info, 'pi-type': e.target.value })}
                                            >
                                                <option value="" disabled>---Seleccione un tipo de propiedad intelectual---</option>
                                                {propiedadIntelectualOptions.map((option) => (
                                                    <option key={option.tipo_prop_id} value={option.tipo_prop_id}>
                                                        {option.tipo_prop_nombre}
                                                    </option>
                                                ))}
                                            </select>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}
                        <div className="column is-12">
                            <button className="button is-fullwidth is-blue" onClick={(e) => {
                                console.log(info)
                                if (validarEmpty(info, ["pi-type", "tipo_atend_id"])) {
                                    if (showPiTypeSelect && (info['pi-type'] == "")) {
                                        return message.error('Debe seleccionar un tipo de propiedad intelectual', 1)
                                    } else {
                                        const newInfo = { ...info };
                                        if (!showPiTypeSelect) {
                                            newInfo['pi-type'] = '1';
                                        }
                                        insertStep(2)
                                        insertState(newInfo)
                                    }

                                }
                            }}>
                                Siguiente
                            </button>
                        </div>
                    </div>
                </div>
            </form>
        </React.Fragment>
    )
}
export default InfoBeneficiario
