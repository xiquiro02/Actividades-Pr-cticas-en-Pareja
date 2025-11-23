// a. Un objeto con al menos 4 propiedades (Ej. computador del aula).
const computadorAula = 
{
    marca: "Lenovo",
    procesador: "Intel Core i5",
    ramGB: 8,
    almacenamientoGB: "512GB SSD",
    estado: "Funcional"
};
// b. Mostrar en consola.
console.log("Marca:", computadorAula.marca);
console.log("Procesador:", computadorAula.procesador);
console.log("RAM (GB):", computadorAula.ramGB);
console.log("Almacenamiento (GB):", computadorAula.almacenamientoGB);
console.log("Estado:", computadorAula.estado);

/* c. Escriban una reflexión compartida:
        i. ¿Por qué un objeto representa mejor a ese elemento que un arreglo?
        Porque el objeto nos permite describirlo usuando las propiedades como
        marca, procesador, etc..
*/