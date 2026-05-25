import React, { useState, useEffect } from 'react';
import Contraparte from "./Contraparte";
import Apoderado from "./Apoderado";

import { App } from 'antd';

const Medicion = ({ state, setState, errors = {} }) => {
    const { message } = App.useApp();

    // Función para manejar cambios en el objeto contraparte
    const handleContraparteChange = (newContraparte) => {
        setState({
            ...state,
            contraparte: newContraparte
        });
    };

    // Función para manejar cambios en el objeto apoderado solicitante
    const handleApoderadoChange = (newApoderado) => {
        setState({
            ...state,
            apoderado_solicitante: newApoderado
        });
    };

    // Función para manejar cambios en el objeto apoderado contraparte
    const handleApoderadoContraparteChange = (newApoderado) => {
        setState({
            ...state,
            apoderado_contraparte: newApoderado
        });
    };

    // Manejar el checkbox de activación apoderado solicitante
    const toggleApoderado = (e) => {
        setState({
            ...state,
            tiene_apoderado: e.target.checked
        });
    };

    // Manejar el checkbox de activación apoderado contraparte
    const toggleApoderadoContraparte = (e) => {
        setState({
            ...state,
            tiene_apoderado_contraparte: e.target.checked
        });
    };

    return (
        <>


            {/* Sección Contraparte - Encapsulada en un Box */}
            <div className="column is-12 mb-4">
                <div className="box has-background-white-ter box-container">
                    <div className="columns is-multiline">
                        <Contraparte 
                            data={state.contraparte} 
                            onChange={handleContraparteChange} 
                            errors={errors.contraparte}
                        />
                    </div>
                </div>
            </div>

            {/* Separador y Checkbox Apoderado Solicitante */}
            <div className="column is-12 mb-2">
                <div className="field">
                    <div className="control">
                        <div className="notification is-white py-3 px-4 shadow-sm notification-separator notification-separator-blue">
                            <label className="checkbox has-text-weight-bold is-size-6 is-flex is-align-items-center checkbox-pointer">
                                <input 
                                    type="checkbox" 
                                    checked={state.tiene_apoderado} 
                                    onChange={toggleApoderado} 
                                    className="mr-3 checkbox-scale"
                                />
                                ¿El Solicitante posee Apoderado?
                            </label>
                        </div>
                    </div>
                </div>
            </div>

            {state.tiene_apoderado && (
                <div className="column is-12 mb-5 animate__animated animate__fadeIn">
                     <div className="box has-background-white-ter box-container">
                        <div className="columns is-multiline">
                            <Apoderado 
                                data={state.apoderado_solicitante} 
                                onChange={handleApoderadoChange} 
                                title="Datos del Apoderado (Solicitante)"
                                errors={errors.apoderado_solicitante}
                            />
                        </div>
                    </div>
                </div>
            )}

            {/* Separador y Checkbox Apoderado Contraparte */}
            <div className="column is-12 mb-2">
                <div className="field">
                     <div className="control">
                        <div className="notification is-white py-3 px-4 shadow-sm notification-separator notification-separator-red">
                            <label className="checkbox has-text-weight-bold is-size-6 is-flex is-align-items-center checkbox-pointer">
                                <input 
                                    type="checkbox" 
                                    checked={state.tiene_apoderado_contraparte} 
                                    onChange={toggleApoderadoContraparte} 
                                    className="mr-3 checkbox-scale"
                                />
                                ¿La Contraparte posee Apoderado?
                            </label>
                        </div>
                    </div>
                </div>
            </div>

            {state.tiene_apoderado_contraparte && (
                <div className="column is-12 mb-4 animate__animated animate__fadeIn">
                    <div className="box has-background-white-ter box-container">
                        <div className="columns is-multiline">
                            <Apoderado 
                                data={state.apoderado_contraparte} 
                                onChange={handleApoderadoContraparteChange} 
                                title="Datos del Apoderado (Contraparte)"
                                errors={errors.apoderado_contraparte}
                            />
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}

export default Medicion;
