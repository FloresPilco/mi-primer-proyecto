function Header({ totalUnidades }) {
return (
    <header>
    <div className="barra">
        <a href="/" className="logo">Mi Tienda</a>
        <nav className="menu">
        <a href="#productos">Productos</a>
        <a href="#carrito">🛒 Carrito ({totalUnidades})</a>
        </nav>
    </div>
    </header>
);
}
export default Header;