// Datos del producto
const nombre = "Zapatillas Urbanas";
const precio = 89.90;
let stock = 8;
const enOferta = true;

// Compra
const cantidad = 2;
const descuento = enOferta ? 0.1 : 0;   // 10% si está en oferta
const subtotal = precio * cantidad;
const total = subtotal - subtotal * descuento;

stock = stock - cantidad;

console.log(`Producto: ${nombre}`);
console.log(`Total a pagar: $${total}`);
console.log(`Stock restante: ${stock}`);
console.log(`¿Quedan unidades?`, stock > 0);