import { Link } from 'react-router';

function formatearPrecio(valor) {
  return valor.toLocaleString('es-AR', { style: 'currency', currency: 'ARS', maximumFractionDigits: 0 });
}

function ProductoCard({ producto }) {
  return (
    <article className="card">
      <div className="card-imagen" aria-hidden="true">{producto.emoji}</div>
      <h2>{producto.nombre}</h2>
      <p className="precio">{formatearPrecio(producto.precio)}</p>
      <p className="descripcion">{producto.descripcion}</p>
      <Link className="boton" to={`/producto/${producto.id}`}>Ver detalle</Link>
    </article>
  );
}

export { formatearPrecio };
export default ProductoCard;
