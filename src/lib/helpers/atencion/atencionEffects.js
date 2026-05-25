export const getAtencionSideEffects = (selectedId, tiposAtencion) => {
    const tipoSeleccionado = tiposAtencion.find(
        t => String(t.tipo_aten_id) === String(selectedId)
    );

    if (!tipoSeleccionado) {
        return {
            showPiTypeSelect: false,
            showOrganismo: false,
        }
    }

    return {
        showPiTypeSelect: tipoSeleccionado.act_pro_int === 't',
        showOrganismo: tipoSeleccionado.organismo_pp === 't',
    };
};