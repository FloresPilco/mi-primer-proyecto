function DetalleProducto({ producto, onCerrar, onAgregar }) {
return (
    <div className="fondo-modal" onClick={onCerrar}>
    <div className="modal detalle" onClick={(e) => e.stopPropagation()}>
        <img className="detalle-imagen" src={producto.imagen} alt={producto.nombre} />
        <div className="detalle-info">
        <h2>{producto.nombre}</h2>
        <p>{producto.descripcion}</p>
        <p className="precio">${producto.precio.toLocaleString("es-PE")}</p>
        <button
            className="boton"
            disabled={producto.stock === 0}
            onClick={() => onAgregar(producto)}
        >
            {producto.stock === 0 ? "Sin stock" : "Agregar al carrito"}
        </button>
        <button className="boton-secundario" onClick={onCerrar}>Cerrar</button>
        </div>
    </div>
    </div>
);
}
export default DetalleProducto;