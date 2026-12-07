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

let subtotal = 0;

if (cantidad > stock ) {
    console.log("no hay stock suficiente");
}   else {
    subtotal = precio * cantidad;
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

const IVA = 0.18;
const conIva = (precio) => precio * (1 + IVA);

const productos = [
    { id: 1, nombre: "Zapatillas Urbanas", precio: 89.90, stock: 8, categoria: "Calzado",imagen: "img/calzado.jpg",descuento:true},
    
    { id: 2, nombre: "Remera Básica", precio: 28.05, stock: 20, categoria: "Ropa",imagen: "img/remera.jpg",descuento:false },
    
    { id: 3, nombre: "pantalones jeans", precio: 89.90, stock: 8, categoria: "Ropa",imagen: "img/pantalones.jpg",descuento:true },
    
    { id: 4, nombre: "polera hoddie casual", precio: 69.90, stock: 8, categoria: "Ropa",imagen: "img/polera-solo.jpg",descuento:true},
    
    { id: 5, nombre: "Gorra", precio: 35, stock: 0, categoria: "Accesorios",imagen: "img/gorras.jpg",descuento:false},

    { id: 6, nombre: "lentes aviador", precio: 38.50, stock: 10, categoria: "Accesorios",imagen: "img/lentes-solo.jpg"},
    
    { id: 7, nombre: "cinturon de cuero", precio: 45.00, stock: 12, categoria: "Accesorios",imagen: "img/cinturon.jpg"},
    
    { id: 8, nombre: "medias deportivas pack", precio: 19.90, stock: 25, categoria: "Calzado",imagen: "img/medias.jpg"},  
];

const titulo = document.querySelector("#Tienda-virtual");
if(titulo) {
    titulo.textContent = "Tu tienda de confianza - Envío a todo el Perú";
}

const enlacesMenu = document.querySelectorAll(".menu a");
enlacesMenu.forEach((enlace) => {
    console.log("Enlace del menú:", enlace.textContent);
});

const banner = document.querySelector("#banner-promo");
if (banner) {
    banner.src = "img/banner.jpg";
    banner.alt = "Banner promocional de la tienda";
}   

const tituloDisponibles = document.querySelector("#titulo-disponibles");
if (tituloDisponibles) {
    const disponiblesCount = productos.filter((p) => p.stock > 0).length;
    tituloDisponibles.textContent = `Productos disponibles (${disponiblesCount})`;
}

const contenedor = document.querySelector("#lista-productos");

const mostrarProductos = (lista) => {
    if (!contenedor) return;
    contenedor.innerHTML = "";

    if(lista.length === 0) {
        contenedor.innerHTML = "<p class='sin-resultados'>No se encontraron productos.</p>";
        return;
    }

    lista.forEach((producto) => {
        const tarjeta = document.createElement("article");
        tarjeta.classList.add("producto");
        if (producto.stock === 0) {
            tarjeta.classList.add("agotado");
        }

        tarjeta.innerHTML = `
        <a href="producto.html?id=${producto.id}">
            <img src="${producto.imagen}" alt="${producto.nombre}">
        </a>
        ${producto.descuento ? '<span class="oferta">Oferta</span>' : ''}
        <h3><a href="producto.html?id=${producto.id}">${producto.nombre}</a></h3>
        <p>Categoría: ${producto.categoria}</p>
        <p><strong>${formatearPrecio(conIva(producto.precio))}</strong></p>
        <p>${producto.stock > 0 ? "stock:" + producto.stock : "sin stock"}</p>
        <button class="boton" data-id="${producto.id}" ${producto.stock === 0 ? "disabled" : ""}>Agregar al carrito</button>`;

        contenedor.appendChild(tarjeta);
    });
};
mostrarProductos(productos);

const formFiltros = document.querySelector("#form-filtros");
const buscador = document.querySelector("#buscador");
const selectCategoria = document.querySelector("#categoria");
const selectOrden = document.querySelector("#orden-precio");

if(formFiltros) {
    formFiltros.addEventListener("submit", (e) => e.preventDefault());
}

const aplicarFiltros = () => {
    if(!buscador || !selectCategoria || !selectOrden) return;
    const texto = buscador.value.toLocaleLowerCase();
    const categoria = selectCategoria.value;
    const orden = selectOrden.value;

    let resultado= productos.filter((p) => {
        const coincideTexto = p.nombre.toLowerCase().includes(texto);
        const coincideCategoria = categoria === "todas" || p.categoria === categoria;
        return coincideTexto && coincideCategoria;
    });

    if (orden === "menor-mayor") {
        resultado.sort((a, b) => a.precio - b.precio);
    } else if (orden === "mayor-menor") {
        resultado.sort((a, b) => b.precio - a.precio);
    }

    mostrarProductos(resultado);
};

if(buscador && selectCategoria && selectOrden) {
    buscador.addEventListener("input", aplicarFiltros);
    selectCategoria.addEventListener("change", aplicarFiltros);
    selectOrden.addEventListener("change", aplicarFiltros);
}   

const formContacto = document.querySelector("#form-contacto");
if (formContacto) {
    formContacto.addEventListener("submit", (e) => {
        e.preventDefault();
        const inputNombre = document.querySelector("#nombre-contacto");
        const errorNombre = document.querySelector("#error-nombre");    

        if (inputNombre && errorNombre) {
            if (inputNombre.value.trim().length < 3) {
                errorNombre.textContent = "El nombre debe tener al menos 3 letras.";
            } else {
                errorNombre.textContent = "";
                alert("¡Mensaje enviado con éxito!");   
                formContacto.reset();
            }
        }
    });
}  

let carrito=JSON.parse(localStorage.getItem("carrito")) || [];      
let cuponAplicado=localStorage.getItem("cupon") === "CAPOL10";

const guardarCarrito = () => {
    localStorage.setItem("carrito", JSON.stringify(carrito));
    localStorage.setItem("cupon", cuponAplicado ? "CAPOL10" : "");
}

const actualizarContador = () => {
    const contador = document.querySelector("#contador-carrito");
    if (contador) {
        const totalCantidad = carrito.reduce((acc, item) => acc + item.cantidad, 0);
        contador.textContent = totalCantidad;
    }
};

const mostrarCarrito = () => {
    const listaCarrito = document.querySelector("#lista-carrito");
    const subtotalEl= document.querySelector("#subtotal-carrito");
    const descuentoEl= document.querySelector("#descuento-carrito");
    const totalEl= document.querySelector("#total-carrito");
    const mensajeEnvio= document.querySelector("#mensaje-envio");
    if(!listaCarrito) return;

    listaCarrito.innerHTML = "";
    if(carrito.length === 0) {
        listaCarrito.innerHTML = "<p class='sin-resultado'>Tu carrito está vacío.</p>";
    }else {
        carrito.forEach((item) => {
            const div = document.createElement("div");
            div.classList.add("item-carrito");
            div.innerHTML = `
                <span>${item.nombre} x ${item.cantidad}</span>
                <span>${formatearPrecio(item.precio) * item.cantidad}</span>
                <button data-quitar="${item.id}">Quitar</button>
            `;
            listaCarrito.appendChild(div);
        });
    }

    const subtotal = carrito.reduce((acc, item) => acc + item.precio * item.cantidad, 0);
    const descuento = cuponAplicado ? subtotal * 0.10 : 0;
    const total = subtotal - descuento;

    if (subtotalEl) subtotalEl.textContent = formatearPrecio(subtotal);
    if (descuentoEl) descuentoEl.textContent = formatearPrecio(descuento);
    if (totalEl) totalEl.textContent = formatearPrecio(total);

    // Envío gratis si subtotal supera 50000
    if (mensajeEnvio) {
        if (subtotal > 50000) {
            mensajeEnvio.textContent = "🎉 ¡Tenés envío gratis! Superaste los $50.000";
        } else {
            mensajeEnvio.textContent = `Te faltan ${formatearPrecio(50000 - subtotal)} para el envío gratis.`;
        }
    }
    actualizarContador();
};

// Agregar al carrito desde catálogo
if (contenedor) {
    contenedor.addEventListener("click", (e) => {
        if (e.target.classList.contains("boton")) {
            const id = Number(e.target.getAttribute("data-id"));
            const producto = productos.find((p) => p.id === id);
            if (!producto) return;

            const existente = carrito.find((item) => item.id === id);
            if (existente) {
                existente.cantidad += 1;
            } else {
                carrito.push({ id: producto.id, nombre: producto.nombre, precio: conIva(producto.precio), cantidad: 1 });
            }
            guardarCarrito();
            mostrarCarrito();
            alert(`${producto.nombre} agregado al carrito`);
        }
    });
}

// Quitar del carrito
const listaCarritoGlobal = document.querySelector("#lista-carrito");
if (listaCarritoGlobal) {
    listaCarritoGlobal.addEventListener("click", (e) => {
        if (e.target.hasAttribute("data-quitar")) {
            const id = Number(e.target.getAttribute("data-quitar"));
            carrito = carrito.filter((item) => item.id !== id);
            guardarCarrito();
            mostrarCarrito();
        }
    });
}

// Cupón CAPOL10
const btnCupon = document.querySelector("#btn-cupon");
if (btnCupon) {
    btnCupon.addEventListener("click", () => {
        const inputCupon = document.querySelector("#cupon");
        const mensajeCupon = document.querySelector("#mensaje-cupon");
        if (inputCupon.value.trim().toUpperCase() === "CAPOL10") {
            cuponAplicado = true;
            guardarCarrito();
            mostrarCarrito();
            if (mensajeCupon) {
                mensajeCupon.textContent = "¡Cupón aplicado! 10% de descuento.";
                mensajeCupon.style.color = "green";
            }
        } else {
            cuponAplicado = false;
            guardarCarrito();
            mostrarCarrito();
            if (mensajeCupon) {
                mensajeCupon.textContent = "Cupón inválido.";
                mensajeCupon.style.color = "red";
            }
        }
    });
}

// Vaciar carrito
const btnVaciar = document.querySelector("#btn-vaciar");
if (btnVaciar) {
    btnVaciar.addEventListener("click", () => {
        carrito = [];
        cuponAplicado = false;
        guardarCarrito();
        mostrarCarrito();
    });
}

// Mostrar carrito al cargar la página
actualizarContador();
mostrarCarrito();



/*
console.log("---productos disponibles---");
const disponibles = productos.filter((p) => p.stock > 0);
disponibles.forEach((p) => {
    console.log(`${p.nombre} -  ${  formatearPrecio(conIva(p.precio))} (stock: ${p.stock})`);
});

const filtrarPorCategoria = (categoria) => {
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

const titulo = document.querySelector("#Tienda-virtual");
if (titulo) {
    titulo.textContent = "Tu tienda de confianza-Envío a todo el Perú";
}

const enlaceMenu = document.querySelectorAll(".menu a");
enlacesMenu.forEach((enlace) => {
    console.log("Enlace del menú:", enlace.textContent);
});

const banner = document.querySelector("#banner-promo");
if (banner) {
    banner.src = "img/banner.jpg";
    banner.alt = "Banner promocional de la tienda";
}

const tituloDisponibles = document.querySelector("#titulo-disponibles");
if (tituloDisponibles) {
    const disponiblesCount = productos.filter((p) => p.stock > 0).length;
    tituloDisponibles.textContent = `Productos disponibles (${disponiblesCount})`;
}

const contenedor = document.querySelector("#lista-productos");

const mostrarProductos = (lista) => {
    if (!contenedor) return;
        contenedor.innerHTML = "";

        if (lista.length === 0) {
            contenedor.innerHTML = "<p class='sin-resultados'>No se encontraron productos.</p>";
            return;
        }
        
        lista.forEach((producto) => {
            const tarjeta = document.createElement("article");
            tarjeta.classList.add("producto");

            if (producto.stock === 0) {
                tarjeta.classList.add("agotado");
            } else { 
                tarjeta.classList.remove("agotado");
            }

            tarjeta.innerHTML = `
            <a href="producto.html?id=${producto.id}">
                <img src="${producto.imagen}" alt="${producto.nombre}">
    </a>

    ${producto.descuento ? '<span class="oferta">Oferta</span>' : ''}

    <h3><a href="producto.html?id=${producto.id}">${producto.nombre}</a></h3>
    <p>Categoría: ${producto.categoria}</p>
    <p><strong> ${formatearPrecio(conIva(producto.precio))}</strong></p>
    <p>${producto.stock > 0 ? "stock:" + producto.stock : "sin stock"}</p>
    <button class="boton" data-id="${producto.id}" ${producto.stock === 0 ? "disabled" : ""}>Agregar al carrito</button>`;
    
contenedor.appendChild(tarjeta);
        });
    };

        mostrarProductos(productos);


        if (contenedor) {
            contenedor.addEventListener("click", (e) => {
                if (e.target.classList.contains("boton")) {
                    const id = Number(e.target.getAttribute("data-id"));
                    console.log(`Producto agregado al carrito (ID: ${id})`);
                }
            });
        }

const formFiltros = document.querySelector("#form-filtros");
const buscador = document.querySelector("#buscador");
const selectCategoria = document.querySelector("#categoria");
const selectOrden = document.querySelector("#orden-precio");

if (formFiltros) {
    formFiltros.addEventListener("submit", (e) => e.preventDefault());
}
    
const aplicarFiltros = () => {
    const texto = buscador.value.toLocaleLowerCase();
    const categoria = selectCategoria.value;
    const orden = selectOrden.value;
    
    let resultado = productos.filter((p) => {
        const coincideTexto = p.nombre.toLowerCase().includes(texto);
        const coincideCategoria = categoria === "todas" || p.categoria === categoria;
        return coincideTexto && coincideCategoria;
    });

    if (orden === "menor-mayor") {
        resultado.sort((a, b) => a.precio - b.precio);
    } else if (orden === "mayor-menor") {
        resultado.sort((a, b) => b.precio - a.precio);
    }

    mostrarProductos(resultado);
};

if (buscador && selectCategoria && selectOrden) {
    buscador.addEventListener("input", aplicarFiltros);
    selectCategoria.addEventListener("change", aplicarFiltros);
    selectOrden.addEventListener("change", aplicarFiltros);
}

// Validación del formulario de contacto (contacto.html)
const formContacto = document.querySelector("#form-contacto");
if (formContacto) {
    formContacto.addEventListener("submit", (e) => {
        e.preventDefault();
        const inputNombre = document.querySelector("#nombre-contacto");
        const errorNombre = document.querySelector("#error-nombre");

        if (inputNombre && errorNombre) {
            if (inputNombre.value.trim().length < 3) {
                errorNombre.textContent = "El nombre debe tener al menos 3 letras.";
                inputNombre.style.borderColor = "red";
            } else {
                errorNombre.textContent = "";
                inputNombre.style.borderColor = "";
                alert("¡Mensaje enviado con éxito!");
                formContacto.reset();
            }
        }
    });
}
*/