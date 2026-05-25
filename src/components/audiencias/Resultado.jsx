import { CheckCircleOutlined } from '@ant-design/icons';
import { Button, Result, Typography } from 'antd';
import Modal from '@/components/general/modal/Modal';
const { Paragraph, Text } = Typography;
const Resultado = ({audiencias, register, id_audiencia, solicitudes}) =>{
    return(
        <div className="box animate__animated animate__fadeInRight animate__faster">
            <Modal show={true}> 
                <div style={{ textAlign: 'center' }}>
                    <a href="https://consulta.enpi.gob.ve/">
                        <img src="/enpi.jpg" className="image-modal" alt="aviso" width={200} height={200}/>
                    </a>
                </div>
            </Modal>
            <Result
                status={id_audiencia==0?'error':'success'}
                title={id_audiencia==0?'Error al registrar audiencia':'Audiencia registrada con éxito'}
                subTitle={`Nro de Audiencia: Nº${id_audiencia}, con una cantidad de solicitudes de ${solicitudes.length}`}
                extra={[
                <Button type="primary" key="console">
                    Ir al inicio
                </Button>,
                ]}
            />

            {id_audiencia!==0?
                <div className="desc pr-6 pl-6">
                <Paragraph>
                    <Text
                    strong
                    style={{
                        fontSize: 16,
                    }}
                    >
                    Información de contacto registrada
                    </Text>
                </Paragraph>
                <Paragraph>
                    <CheckCircleOutlined className="site-result-demo-error-icon" />Nombre y Apellido: <a>{register.nombre_contacto+' '+register.apellido_contacto}</a>
                </Paragraph>
                <Paragraph>
                    <CheckCircleOutlined className="site-result-demo-error-icon" />Correo: <a>{register.correo_contacto}</a>
                </Paragraph>
                <Paragraph>
                    <CheckCircleOutlined className="site-result-demo-error-icon" />Teléfono: <a>{register.telefono_contacto}</a>
                </Paragraph>
            </div>:null}
        </div>
    )
}

export default Resultado