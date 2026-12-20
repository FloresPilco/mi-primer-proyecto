function Carrito({ items, onCambiar, onQuitar, onVaciar }) {
  const total = items.reduce((acc, i) => acc + i.precio * i.cantidad, 0);
return (
    <section className="carrito" id="carrito">
    <h2>🛒 Tu carrito</h2>
    {items.length === 0 ? (
        <p>Tu carrito está vacío</p>
    ) : (
        <>
        {items.map((item) => (
            <div key={item.id} className="item-carrito">
            <span>{item.nombre} x {item.cantidad}</span>
              <span>${(item.precio * item.cantidad).toLocaleString("es-AR")}</span>
            <button onClick={() => onCambiar(item.id, -1)}>-</button>
            <button
                disabled={item.cantidad >= item.stock}
                onClick={() => onCambiar(item.id, 1)}
            >+</button>
            <button onClick={() => onQuitar(item.id)}>🗑️</button>
            </div>
        ))}
        <p><strong>Total: ${total.toLocaleString("es-AR")}</strong></p>
        <button className="boton" onClick={onVaciar}>Vaciar carrito</button>
        </>
    )}
    </section>
);
}
export default Carrito;