// Arreglo resultante del ejercicio anterior
let verduras = ["Tomate", "Lechuga", "Cebolla", "Zanahoria"];

// a) Recorrer usando FOR (posición y valor)
console.log("Recorrido con for:");
for (let i = 0; i < verduras.length; i++) 
{
    console.log("Posición:", i, "Valor:", verduras[i]);
}

// b) Recorrer usando FOR...OF (solo valores)
console.log("Recorrido con for...of:");
for (let verdura of verduras) 
{
    console.log(verdura);
}

/* c. En pareja, discutan y escriban una conclusión breve:
        i. ¿Cuándo es más útil for?
        Es más útil cuando necesitas pociones o índices del arreglo.
        ii. ¿Cuándo es más útil for...of?
        Es más útil cuando necesitas solo los valores del arreglo.
*/