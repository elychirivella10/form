import { useContext, useRef } from 'react';
import { SelectOutlined } from '@ant-design/icons';
import { Result, Flex} from 'antd';
import {ModalProvider} from './Modal';
//Instancia de app de antd, para usar componentes si colocar manualmente la configuracion
import { App } from 'antd';

const TypeDescription = ({insertStepApp, info, setInfo, tiposAtencion}) => {
    //obtenemos la variable de mensaje que traemos de la instancia App
    const {message} = App.useApp();
    const { handleClose } = useContext(ModalProvider);
    const buttonRef = useRef(null);

    const onSubmit = (e) => {
        e.preventDefault();
        buttonRef.current.setAttribute('disabled', true);

        const selectedId = info["tipo-atencion-usu"];

        if (!selectedId || selectedId === "") {
            message.error('Debe seleccionar al menos un tipo de descripción', 1);
            buttonRef.current.removeAttribute('disabled');
            return;
        }

        const banderaDe = selectedId === '5';
        const banderaMediacion = selectedId === '23';

        setInfo(prevInfo => ({
            ...prevInfo,
            "bandera_denuncia": banderaDe,
            "bandera_mediacion": banderaMediacion
        }));
        
        setTimeout(() => {
            if (selectedId === '7') {
                insertStepApp(2);
            }
            handleClose();
        }, 500);
    };
    
    return(
        <div className="columns is-centered is-multiline">
            <div className="column is-5">
                <div className="box">
                    <Result
                        icon={<SelectOutlined />}
                        title="Seleccione un tipo de descripción"
                        subTitle="Esta información es obligatoria"
                    />
                    <div className="field pb-4 mb-2">
                        <p className="control">
                            <span className="select" name="id_tipo_atencion">
                                <select 
                                    name="tipo-atencion-usu" 
                                    required 
                                    value={info["tipo-atencion-usu"]}
                                    onChange={(e) => {
                                        setInfo(prevInfo => ({
                                            ...prevInfo,
                                            [e.target.name]: e.target.value,
                                        }));
                                    }}
                                >
                                    <option value="">---Seleccione una Descripción---</option>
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
                    <Flex
                        vertical
                        gap="small"
                        style={{
                        width: '100%',
                        }}
                    >
                        <button ref={buttonRef} className="button is-fullwidth is-blue" onClick={onSubmit}>Siguiente</button>
                    </Flex>
                    
                </div>
            </div>
        </div>
    )
}
export default TypeDescription
