import { useEffect, useState } from 'react';
import ProductoCard from '../components/ProductoCard.jsx';

// La dirección de la API no se escribe fija: cambia entre la computadora y la nube.
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

function Catalogo() {
  const [productos, setProductos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function cargarProductos() {
      try {
        const respuesta = await fetch(`${API_URL}/api/productos`);
        // fetch no lanza error ante un 404 o 500: hay que verificar respuesta.ok
        if (!respuesta.ok) {
          throw new Error('Error HTTP ' + respuesta.status);
        }
        const datos = await respuesta.json();
        setProductos(datos);
      } catch (e) {
        setError('No se pudieron cargar los productos. Intentá de nuevo en unos instantes.');
      } finally {
        setCargando(false);
      }
    }
    cargarProductos();
  }, []);

  if (cargando) {
    return (
      <section>
        <h1>Catálogo</h1>
        <p>Cargando productos... (la primera vez puede tardar hasta un minuto)</p>
      </section>
    );
  }

  if (error) {
    return (
      <section>
        <h1>Catálogo</h1>
        <p>{error}</p>
      </section>
    );
  }

  return (
    <section>
      <h1>Catálogo</h1>
      <div className="grilla">
        {productos.map((producto) => (
          <ProductoCard key={producto.id} producto={producto} />
        ))}
      </div>
    </section>
  );
}

export default Catalogo;
