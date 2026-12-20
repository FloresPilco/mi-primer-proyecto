function Filtros({ busqueda, onBusqueda, categoria, onCategoria, categorias }) {
return (
    <div className="filtros">
    <input
        type="text"
        placeholder="Buscar productos..."
        value={busqueda}
        onChange={(e) => onBusqueda(e.target.value)}
    />
    <select value={categoria} onChange={(e) => onCategoria(e.target.value)}>
        <option value="todas">Todas las categorías</option>
        {categorias.map((c) => (
        <option key={c} value={c}>{c}</option>
        ))}
    </select>
    </div>
);
}
export default Filtros;