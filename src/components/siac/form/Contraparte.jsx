import React, { useState } from 'react';
import { estados } from "./estados";
import { filterMun } from "./municipios";
import { filterPar } from "./parroquias";
import axios from "axios";
import { rutaAxios } from "@/lib/helpers/axios/variablesGoblales";
import alerta from "@/components/general/alert/Alert";

const Contraparte = ({ data, onChange, errors = {} }) => {
    
    const [searchId, setSearchId] = useState("");

    const handleSearch = async (e) => {
        e.preventDefault();
        if(!searchId) return alerta.open({type:"warning", message:'Ingrese una cédula o RIF'});
        const documentId = encodeURIComponent(searchId.trim());
        if(!documentId) return alerta.open({type:"warning", message:'Ingrese una cédula o RIF válida'});
        
        try {
            const respuesta = await axios.get(`${rutaAxios}buscar_datos_cedula_mediacion/${documentId}`);
            const resData = respuesta.data;
            
            if (resData && Object.keys(resData).length > 0) {
                 const person = resData
                 // Mapeo de respuesta API a estructura local
                 onChange({
                    ...data,
                    ident_valor: person.ter_identificacion,
                    nombre_razon: person.ter_nombre,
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
                    <h3 className="title is-5">Datos de la Contraparte</h3>
                 </div>
            </div>

            {/* Search Section */}
            <div className="column is-12">
                <div className="field has-addons">
                     <div className="control">
                        <a className="button is-static">
                            Buscar Cédula o Rif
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

            {/* Name, Type, ID */}
            <div className="column is-6">
                <div className="field">
                    <label className="label">Nombres y Apellidos / Razón Social *</label>
                    <div className="control">
                        <input 
                            className={`input ${errors.nombre_razon ? "is-danger" : ""}`} 
                            type="text" 
                            name="nombre_razon"
                            placeholder="Ej: Juan Pérez o Empresa C.A." 
                            value={data?.nombre_razon || ""}
                            onChange={handleChange}
                            required
                        />
                    </div>
                    {errors.nombre_razon && (
                        <p className="help is-white">{errors.nombre_razon}</p>
                    )}
                </div>
            </div>
             <div className="column is-2">
                <div className="field">
                    <label className="label">Tipo</label>
                    <div className="control">
                        <div className="select is-fullwidth">
                            <select name="ident_tipo" value={data?.ident_tipo || "V"} onChange={handleChange} className={errors.ident_tipo ? "is-danger" : ""}>
                                <option value="V">V - Venezolano</option>
                                <option value="E">E - Extranjero</option>
                                <option value="J">J - Jurídico</option>
                                <option value="G">G - Gubernamental</option>
                            </select>
                        </div>
                    </div>
                    {errors.ident_tipo && (
                        <p className="help is-white">{errors.ident_tipo}</p>
                    )}
                </div>
            </div>
            <div className="column is-4">
                <div className="field">
                    <label className="label">Identificación (C.I. / RIF)</label>
                    <div className="control">
                        <input 
                            className={`input ${errors.ident_valor ? "is-danger" : ""}`} 
                            type="text" 
                            name="ident_valor"
                            value={data?.ident_valor || ""}
                            onChange={handleChange}
                            placeholder="Ej: 22915510"
                        />
                    </div>
                    {errors.ident_valor && (
                        <p className="help is-white">{errors.ident_valor}</p>
                    )}
                </div>
            </div>

            {/* Phone, Email */}
            <div className="column is-6">
                <div className="field">
                    <label className="label">Teléfono *</label>
                    <div className="control">
                        <input 
                            className={`input ${errors.telefono ? "is-danger" : ""}`} 
                            type="text" 
                            name="telefono"
                            placeholder="Ej: 04123546525" 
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
                    <label className="label">Correo electrónico *</label>
                    <div className="control">
                        <input 
                            className={`input ${errors.correo ? "is-danger" : ""}`} 
                            type="email" 
                            name="correo"
                            placeholder="ejemplo@dominio.com" 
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

            {/* Address Selectors */}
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
                            <select name="estado" value={data?.estado || ""} onChange={handleChange} className={errors.estado ? "is-danger" : ""}>
                                <option value="">Seleccione</option>
                                {estados.map(e => (
                                    <option key={e.estadoid} value={e.estadoid}>{e.estadonom}</option>
                                ))}
                            </select>
                        </div>
                    </div>
                    {errors.estado && (
                        <p className="help is-white">{errors.estado}</p>
                    )}
                </div>
            </div>
             <div className="column is-3">
                 <div className="field">
                    <label className="label">Municipio</label>
                    <div className="control">
                        <div className="select is-fullwidth">
                            <select name="municipio" value={data?.municipio || ""} onChange={handleChange} className={errors.municipio ? "is-danger" : ""}>
                                <option value="">Seleccione Municipio</option>
                                {data?.estado && filterMun(data.estado).map(e => (
                                    <option key={e.municipioid} value={e.municipioid}>{e.municipionom}</option>
                                ))}
                            </select>
                        </div>
                    </div>
                    {errors.municipio && (
                        <p className="help is-white">{errors.municipio}</p>
                    )}
                </div>
            </div>
             <div className="column is-3">
                 <div className="field">
                    <label className="label">Parroquia</label>
                    <div className="control">
                        <div className="select is-fullwidth">
                            <select name="parroquia" value={data?.parroquia || ""} onChange={handleChange} className={errors.parroquia ? "is-danger" : ""}>
                                <option value="">Seleccione Parroquia</option>
                                {data?.municipio && filterPar(data.municipio).map(e => (
                                    <option key={e.parroquiaid} value={e.parroquiaid}>{e.parroquianom}</option>
                                ))}
                            </select>
                        </div>
                    </div>
                    {errors.parroquia && (
                        <p className="help is-white">{errors.parroquia}</p>
                    )}
                </div>
            </div>

            {/* Full Address */}
            <div className="column is-12">
                <div className="field">
                    <label className="label">Dirección Completa</label>
                    <div className="control">
                        <input 
                            className={`input ${errors.direccion ? "is-danger" : ""}`} 
                            type="text" 
                            name="direccion"
                            placeholder="Calle, Edificio, Apartamento/Local" 
                            value={data?.direccion || ""}
                            onChange={handleChange}
                        />
                    </div>
                    {errors.direccion && (
                        <p className="help is-white">{errors.direccion}</p>
                    )}
                </div>
            </div>
        </>
    )
}

export default Contraparte
