import { Link, Route, Routes } from 'react-router';
import Catalogo from './pages/Catalogo.jsx';
import Detalle from './pages/Detalle.jsx';

function App() {
  return (
    <>
      <header className="encabezado">
        <Link to="/" className="logo">🛍️ TiendaSimple</Link>
      </header>
      <main className="contenedor">
        <Routes>
          <Route path="/" element={<Catalogo />} />
          <Route path="/producto/:id" element={<Detalle />} />
          <Route path="*" element={<h1>Página no encontrada</h1>} />
        </Routes>
      </main>
    </>
  );
}

export default App;
