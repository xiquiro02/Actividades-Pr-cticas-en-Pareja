// a. Crear un arreglo con 4 verduras
let verduras = ["Tomate", "Lechuga", "Cebolla", "Zanahoria"];
console.log("Inicial:", verduras);

// b. Operaciones
// push() → agregar al final
verduras.push("Pepino");
console.log(`Después de push: ${verduras}`);

// pop() → eliminar el último
verduras.pop();
console.log("Después de pop:", verduras);

// unshift() → agregar al inicio
verduras.unshift("Aguacate");
console.log(`Después de unshift: ${verduras}`);
// shift() → eliminar el primero
verduras.shift();
console.log("Después de shift:", verduras);

// c. Mostrar cantidad de elementos
console.log("Cantidad total de elementos:", verduras.length);
