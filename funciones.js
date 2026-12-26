function esMayorDeEdad (edad) {
    let booleano = edad >= 18;
    return booleano;
}

function describirPersona (nombre, edad){
    return nombre + " tiene "+ edad + " años";
}

function clasificarPersona(nombre, edad){
    let respuesta;
    if(esMayorDeEdad(edad)){
        respuesta = nombre + " es mayor de edad";
    } else {
        respuesta = nombre + " es menor de edad";
    } 
    return respuesta;
}
//console.log(esMayorDeEdad(12));

//console.log(describirPersona("Santiago", 25));

//console.log(clasificarPersona("santiago", 17));

console.log(clasificarPersona("Ana", 15));
console.log(clasificarPersona("Luis", 30));