import TarjetaProducto from "./TarjetaProducto";

function ListaProductos({ productos, onAgregar, onVerDetalle }) {
if (productos.length === 0) {
    return <p>No se encontraron productos.</p>;
}
return (
    <section className="productos" id="productos">
    {productos.map((p) => (
        <TarjetaProducto key={p.id} producto={p} onAgregar={onAgregar} onVerDetalle={onVerDetalle} />
    ))}
    </section>
);
}
export default ListaProductos;