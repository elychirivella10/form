import React, { useState } from 'react';
import { estados } from "./estados";
import { filterMun } from "./municipios";
import { filterPar } from "./parroquias";
import axios from "axios";
import { rutaAxios } from "@/lib/helpers/axios/variablesGoblales";
import alerta from "@/components/general/alert/Alert";

const Apoderado = ({ data, onChange, title = "Datos del Apoderado", errors = {} }) => {
    
    const [searchId, setSearchId] = useState("");

    const handleSearch = async (e) => {
        e.preventDefault();
        if(!searchId) return alerta.open({type:"warning", message:'Ingrese una cédula'});
        const documentId = encodeURIComponent(searchId.trim());
        if(!documentId) return alerta.open({type:"warning", message:'Ingrese una cédula válida'});
        
        try {
            const respuesta = await axios.get(`${rutaAxios}buscar_datos_cedula_mediacion/${documentId}`);
            const resData = respuesta.data;
            
            if (resData) {
                 const person = resData
                 // Mapeo de respuesta API a estructura local
                 onChange({
                    ...data,
                    ci: person.ter_identificacion,
                    nombres: person.ter_nombre,
                    telefono: person.ter_telefono,
                    correo: person.ter_correo,
                    ident_tipo: person.ter_tipo_per,
                    estado: person.ter_estado,
                    municipio: person.ter_municipio,
                    parroquia: person.ter_parroquia,
                    direccion: person.ter_direccion
                    
                });
                alerta.open({type:"success", message:'Datos cargados correctamente'});
            } else {
                alerta.open({type:"warning", message:'No se han encontrado datos'});
            }
        } catch (error) {
            console.error(error);
            alerta.open({type:"error", message:'Error al buscar datos'});
        }
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        
        let newData = { ...data, [name]: value };
        
        if (name === 'estado') {
            newData.municipio = "";
            newData.parroquia = "";
        }
        if (name === 'municipio') {
            newData.parroquia = "";
        }

        onChange(newData);
    };

    return (
        <>
            <div className="column is-12">
                 <div className="notification is-light is-info">
                    <h3 className="title is-5">{title}</h3>
                 </div>
            </div>

            {/* Search Section */}
            <div className="column is-12">
                <div className="field has-addons">
                     <div className="control">
                        <a className="button is-static">
                            Buscar Cédula
                        </a>
                    </div>
                    <div className="control is-expanded">
                        <input 
                            className="input" 
                            type="text" 
                            placeholder="Buscar..." 
                            value={searchId}
                            onChange={(e) => setSearchId(e.target.value)}
                        />
                    </div>
                    <div className="control">
                        <button className="button is-link" onClick={handleSearch}>
                            Buscar
                        </button>
                    </div>
                </div>
            </div>

            {/* Tipo Apoderado & Inpre */}
            <div className="column is-6">
                <div className="field">
                    <label className="label">Nº Inpreabogado (Si aplica)</label>
                    <div className="control">
                        <input 
                            className="input" 
                            type="text" 
                            name="impre"
                            placeholder="Ej: 12345" 
                            value={data?.impre || ""}
                            onChange={handleChange}
                        />
                    </div>
                </div>
            </div>

            {/* Identificación y Nombres */}
             <div className="column is-2">
                <div className="field">
                    <label className="label">Tipo</label>
                    <div className="control">
                        <div className="select is-fullwidth">
                            <select name="ident_tipo" value={data?.ident_tipo || "V"} onChange={handleChange}>
                                <option value="V">V - Venezolano</option>
                                <option value="E">E - Extranjero</option>
                            </select>
                        </div>
                    </div>
                </div>
            </div>
            <div className="column is-4">
                <div className="field">
                    <label className="label">Cédula de Identidad</label>
                    <div className="control">
                        <input 
                            className={`input ${errors.ci ? "is-danger" : ""}`} 
                            type="text" 
                            name="ci"
                            value={data?.ci || ""}
                            onChange={handleChange}
                            placeholder="Ej: 19933177"
                        />
                    </div>
                    {errors.ci && (
                        <p className="help is-white">{errors.ci}</p>
                    )}
                </div>
            </div>
            <div className="column is-6">
                <div className="field">
                    <label className="label">Nombres y Apellidos</label>
                    <div className="control">
                        <input 
                            className={`input ${errors.nombres ? "is-danger" : ""}`} 
                            type="text" 
                            name="nombres"
                            placeholder="Ej: Freddy Torres" 
                            value={data?.nombres || ""}
                            onChange={handleChange}
                            required
                        />
                    </div>
                    {errors.nombres && (
                        <p className="help is-white">{errors.nombres}</p>
                    )}
                </div>
            </div>

            {/* Contacto */}
            <div className="column is-6">
                <div className="field">
                    <label className="label">Teléfono</label>
                    <div className="control">
                        <input 
                            className={`input ${errors.telefono ? "is-danger" : ""}`} 
                            type="text" 
                            name="telefono"
                            placeholder="Ej: 04143995654" 
                            value={data?.telefono || ""}
                            onChange={handleChange}
                            required
                        />
                    </div>
                    {errors.telefono && (
                        <p className="help is-white">{errors.telefono}</p>
                    )}
                </div>
            </div>
            <div className="column is-6">
                <div className="field">
                    <label className="label">Correo electrónico</label>
                    <div className="control">
                        <input 
                            className={`input ${errors.correo ? "is-danger" : ""}`} 
                            type="email" 
                            name="correo"
                            placeholder="ejemplo@gmail.com" 
                            value={data?.correo || ""}
                            onChange={handleChange}
                            required
                        />
                    </div>
                    {errors.correo && (
                        <p className="help is-white">{errors.correo}</p>
                    )}
                </div>
            </div>

            {/* Dirección */}
            <div className="column is-3">
                 <div className="field">
                    <label className="label">País</label>
                    <div className="control">
                        <div className="select is-fullwidth">
                            <select name="pais" value={data?.pais || "1"} onChange={handleChange}>
                                <option value="1">Venezuela</option>
                            </select>
                        </div>
                    </div>
                </div>
            </div>
             <div className="column is-3">
                 <div className="field">
                    <label className="label">Estado</label>
                    <div className="control">
                        <div className="select is-fullwidth">
                            <select name="estado" value={data?.estado || ""} onChange={handleChange}>
                                <option value="">Seleccione</option>
                                {estados.map(e => (
                                    <option key={e.estadoid} value={e.estadoid}>{e.estadonom}</option>
                                ))}
                            </select>
                        </div>
                    </div>
                </div>
            </div>
             <div className="column is-3">
                 <div className="field">
                    <label className="label">Municipio</label>
                    <div className="control">
                        <div className="select is-fullwidth">
                            <select name="municipio" value={data?.municipio || ""} onChange={handleChange}>
                                <option value="">Seleccione Municipio</option>
                                {data?.estado && filterMun(data.estado).map(e => (
                                    <option key={e.municipioid} value={e.municipioid}>{e.municipionom}</option>
                                ))}
                            </select>
                        </div>
                    </div>
                </div>
            </div>
             <div className="column is-3">
                 <div className="field">
                    <label className="label">Parroquia</label>
                    <div className="control">
                        <div className="select is-fullwidth">
                            <select name="parroquia" value={data?.parroquia || ""} onChange={handleChange}>
                                <option value="">Seleccione Parroquia</option>
                                {data?.municipio && filterPar(data.municipio).map(e => (
                                    <option key={e.parroquiaid} value={e.parroquiaid}>{e.parroquianom}</option>
                                ))}
                            </select>
                        </div>
                    </div>
                </div>
            </div>

            <div className="column is-12">
                <div className="field">
                    <label className="label">Dirección Completa</label>
                    <div className="control">
                        <input 
                            className="input" 
                            type="text" 
                            name="direccion"
                            placeholder="Calle, Edificio, Apartamento/Local" 
                            value={data?.direccion || ""}
                            onChange={handleChange}
                        />
                    </div>
                </div>
            </div>
        </>
    )
}

export default Apoderado
