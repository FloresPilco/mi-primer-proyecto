const formatearPrecio = (precio) => { return`s/ ${precio.toLocaleString("es-PE",{
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
})}`;
};

// Datos del producto

const nombre = "Zapatillas Urbanas";
const precio = 89.90;
let stock = 8;
const enOferta = true;
const cantidad = 2;
const cupon = "verano";

if (cantidad > stock ) {
    console.log("no hay stock suficiente");
}   else {
    let subtotal = precio * cantidad;
}
if (enOferta) {
    subtotal =  subtotal * 0.9;
}
if(cantidad >= 3)  {
    subtotal = subtotal *0.9;
}
if (cupon ==="verano") {
    subtotal = subtotal -20;
}
if (subtotal < 0) {
    subtotal = 0;
}
const envio = subtotal >=200 ? 0 :10;
const total = subtotal + envio;

stock = stock - cantidad;

console.log(`Producto: ${nombre}`);
console.log(`subtotal con descuento: ${formatearPrecio(subtotal)}`);
console.log(`envio: ${envio === 0 ? "gratis " : formatearPrecio(envio)}`);
console.log(`Total a pagar: ${formatearPrecio(total)}`);
console.log(`Stock restante: ${stock}`);
console.log(`¿Quedan unidades?`, stock > 0);

const IVA = 0.21;
const conIva = (precio) => precio * (1 + IVA);

const productos = [
    { id: 1, nombre: "Zapatillas Urbanas", precio: 89.90, stock: 8, categoria: "Calzado" },
    { id: 2, nombre: "Remera Básica", precio: 28.05, stock: 20, categoria: "Ropa" },
    { id: 3, nombre: "pantalones jeans", precio: 89.90, stock: 8, categoria: "Ropa" },
    { id: 4, nombre: "polera hoddie casual", precio: 69.90, stock: 8, categoria: "Ropa" },
    { id: 5, nombre: "Gorra", precio: 35, stock: 15, categoria: "Accesorios" },
    { id: 6, nombre: "lentes aviador", precio: 38.50, stock: 10, categoria: "Accesorios" },
    { id: 7, nombre: "cinturon de cuero", precio: 45.00, stock: 12, categoria: "Accesorios" },
    { id: 8, nombre: "medias deportivas pack", precio: 19.90, stock: 25, categoria: "Calzado" },
    
];

console.log("---productos disponibles---");
const disponibles = productos.filter((p) => p.stock > 0);
disponibles.forEach((p) => {
    console.log(`${p.nombre} -  ${  formatearPrecio(conIva(p.precio))} (stock: ${p.stock})`);
});

const filtrarporcategoria = (categoria) => {
    return productos.filter(
        (p) => p.categoria.toLocaleLowerCase() === categoria.toLocaleLowerCase()
    );
};

console.log("Productos en Accesorios:", filtrarPorCategoria("Accesorios"));
console.log("Productos en Ropa:", filtrarPorCategoria("Ropa"));

// 4. Calcular con map una lista de precios con 10% de descuento

const preciosConDescuento = productos.map((p) => ({
    nombre: p.nombre,
    precioOriginal: p.precio,
  precioConDescuento: formatearPrecio(p.precio * 0.9)
}));

console.log("Lista con 10% de descuento:", preciosConDescuento);


