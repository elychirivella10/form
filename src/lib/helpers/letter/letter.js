export function capiLetter(str) {
    return str.charAt(0).toUpperCase() + str.slice(1);
}

export function contarCaracteres(cadena, limite, message) {
    "use strict";
  
    if (cadena.length > limite) {
        message.error('Este campo no puede tener mas de'+' '+limite+' '+'caracteres', 1)
    } else {
        return true;
    }
}