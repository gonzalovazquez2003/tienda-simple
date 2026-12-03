import { Link, useParams } from 'react-router';
import productos from '../data/productos.js';
import { formatearPrecio } from '../components/ProductoCard.jsx';

function Detalle() {
  const { id } = useParams();
  // El parámetro de la URL siempre llega como texto: se convierte a número.
  const producto = productos.find((p) => p.id === Number(id));

  if (!producto) {
    return (
      <section>
        <h1>Producto no encontrado</h1>
        <Link className="boton" to="/">Volver al catálogo</Link>
      </section>
    );
  }

  return (
    <section className="detalle">
      <div className="detalle-imagen" aria-hidden="true">{producto.emoji}</div>
      <div>
        <h1>{producto.nombre}</h1>
        <p className="precio">{formatearPrecio(producto.precio)}</p>
        <p>{producto.descripcion}</p>
        <Link className="boton" to="/">← Volver al catálogo</Link>
      </div>
    </section>
  );
}

export default Detalle;
