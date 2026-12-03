const express = require('express');
const cors = require('cors');

// Configuración por variables de entorno (Unidad 7):
// - PORT: la define Render; en la computadora se usa 3000.
// - ORIGEN_WEB: dirección del frontend que puede consumir la API (CORS).
const PORT = process.env.PORT || 3000;
const ORIGEN_WEB = process.env.ORIGEN_WEB || 'http://localhost:5173';

const app = express();
app.use(cors({ origin: ORIGEN_WEB }));

// Los mismos productos del TP1, ahora definidos en el backend.
const productos = [
  {
    id: 1,
    nombre: 'Auriculares Bluetooth',
    precio: 24999,
    descripcion: 'Auriculares inalámbricos con cancelación de ruido y 20 horas de batería.',
    emoji: '🎧',
  },
  {
    id: 2,
    nombre: 'Teclado Mecánico',
    precio: 38500,
    descripcion: 'Teclado mecánico compacto con switches rojos e iluminación RGB.',
    emoji: '⌨️',
  },
  {
    id: 3,
    nombre: 'Mouse Gamer',
    precio: 15990,
    descripcion: 'Mouse ergonómico de 6 botones y sensor óptico de hasta 12.000 DPI.',
    emoji: '🖱️',
  },
  {
    id: 4,
    nombre: 'Monitor 24"',
    precio: 189000,
    descripcion: 'Monitor Full HD de 24 pulgadas, panel IPS y 75 Hz de frecuencia.',
    emoji: '🖥️',
  },
  {
    id: 5,
    nombre: 'Webcam HD',
    precio: 21750,
    descripcion: 'Cámara web 1080p con micrófono integrado, ideal para clases y reuniones.',
    emoji: '📷',
  },
  {
    id: 6,
    nombre: 'Mochila para Notebook',
    precio: 29900,
    descripcion: 'Mochila resistente al agua con compartimento acolchado para notebook de 15".',
    emoji: '🎒',
  },
];

// Único endpoint del TP2: devuelve el listado de productos en formato JSON.
app.get('/api/productos', (req, res) => {
  res.json(productos);
});

app.listen(PORT, () => {
  console.log(`API escuchando en el puerto ${PORT}`);
});
