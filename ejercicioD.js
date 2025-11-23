// d) Arreglo de Objetos (Integración)
// Arreglo de inventario con 3 objetos
const inventario = 
[
    {
        nombre: "Cuaderno",
        hojas: 80,
        uso: "Tomar apuntes"
    },
    {
        nombre: "Teclado",
        tipo: "Mecánico",
        uso: "Escribir y programar"
    },
    {
        nombre: "Audífonos",
        conexion: "Bluetooth",
        uso: "Escuchar música o clases"
    }
];

// Recorremos el arreglo con for...of
// Mostramos solo una propiedad de cada objeto (nombre)
console.log("Propiedades del inventario:\n");

for (const item of inventario) 
{
    console.log("Nombre:", item.nombre);
}
