import { useState, useEffect } from "react";
import Header from "./components/Header";
import Filtros from "./components/Filtros";
import ListaProductos from "./components/ListaProductos";
import DetalleProducto from "./components/DetalleProducto";
import Carrito from "./components/Carrito";
import Footer from "./components/Footer";

const adaptar = (p) => ({
  id: p.id,
  nombre: p.title,
  precio: p.price,
  stock: p.stock,
  categoria: p.category,
  imagen: p.thumbnail,
  descripcion: p.description,
});

function App() {
  const [productos, setProductos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);
  const [busqueda, setBusqueda] = useState("");
  const [categoria, setCategoria] = useState("todas");
  const [seleccionado, setSeleccionado] = useState(null);
  const [carrito, setCarrito] = useState(() => {
    const guardado = localStorage.getItem("carrito");
    return guardado ? JSON.parse(guardado) : [];
  });

  useEffect(() => {
  const cargar = async () => {
    try {
      const [r1, r2] = await Promise.all([
        fetch("https://dummyjson.com/products/category/smartphones?limit=10"),
        fetch("https://dummyjson.com/products/category/laptops?limit=10"),
      ]);
      if (!r1.ok || !r2.ok) throw new Error("Error al cargar");
      const d1 = await r1.json();
      const d2 = await r2.json();
      const todos = [...d1.products, ...d2.products];
      setProductos(todos.map(adaptar));
    } catch (e) {
      setError(e.message);
    } finally {
      setCargando(false);
    }
  };
  cargar();
}, []);

  useEffect(() => {
    localStorage.setItem("carrito", JSON.stringify(carrito));
  }, [carrito]);

  const agregar = (producto) => {
    const existe = carrito.find((i) => i.id === producto.id);
    if (existe) {
      setCarrito(carrito.map((i) =>
        i.id === producto.id && i.cantidad < producto.stock
          ? { ...i, cantidad: i.cantidad + 1 } : i));
    } else {
      setCarrito([...carrito, { ...producto, cantidad: 1 }]);
    }
  };

  const cambiarCantidad = (id, cambio) => {
    setCarrito(
      carrito
        .map((i) => (i.id === id ? { ...i, cantidad: i.cantidad + cambio } : i))
        .filter((i) => i.cantidad > 0)
    );
  };

  const quitar = (id) => setCarrito(carrito.filter((i) => i.id !== id));
  const vaciar = () => setCarrito([]);

  const categorias = [...new Set(productos.map((p) => p.categoria))];
  const totalUnidades = carrito.reduce((acc, i) => acc + i.cantidad, 0);
  const filtrados = productos.filter((p) =>
    p.nombre.toLowerCase().includes(busqueda.toLowerCase()) &&
    (categoria === "todas" || p.categoria === categoria)
  );

  return (
    <>
      <Header totalUnidades={totalUnidades} />
      <main>
        <Filtros
          busqueda={busqueda} onBusqueda={setBusqueda}
          categoria={categoria} onCategoria={setCategoria}
          categorias={categorias}
        />
        {cargando && <p>Cargando productos...</p>}
        {error && <p className="error">No se pudo cargar: {error}</p>}
        {!cargando && !error && (
          <ListaProductos
            productos={filtrados}
            onAgregar={agregar}
            onVerDetalle={setSeleccionado}
          />
        )}
        <Carrito items={carrito} onCambiar={cambiarCantidad} onQuitar={quitar} onVaciar={vaciar} />
      </main>
      {seleccionado && (
        <DetalleProducto
          producto={seleccionado}
          onCerrar={() => setSeleccionado(null)}
          onAgregar={agregar}
        />
      )}
      <Footer />
    </>
  );
}
export default App;