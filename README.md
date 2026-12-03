# TiendaSimple

Catálogo de productos de una tienda online ficticia. Trabajo Práctico Nro 2 (Integrador) de Tecnologías Web.

## Enlaces

- **Frontend publicado:** COMPLETAR (por ejemplo https://mi-tienda.netlify.app)
- **Endpoint del backend:** COMPLETAR (por ejemplo https://mi-api.onrender.com/api/productos)
- **Repositorio de GitHub:** COMPLETAR (por ejemplo https://github.com/usuario/tienda-simple)
- **Tablero Kanban:** COMPLETAR (enlace público a GitHub Projects o Trello)

> El backend está en el plan gratuito de Render: si estuvo 15 minutos sin recibir solicitudes, la primera
> puede tardar cerca de un minuto en responder.

## Estructura

```
backend/    API en Node.js + Express (un endpoint) con su Dockerfile
frontend/   SPA en React + Vite + React Router
.github/    Pipeline de GitHub Actions (construye la imagen Docker del backend)
```

## Ejecutar en la computadora

Backend (puerto 3000):

```
cd backend
npm install
npm run dev
```

Frontend (puerto 5173), en otra terminal:

```
cd frontend
npm install
npm run dev
```

Endpoint: `GET /api/productos` devuelve el listado de productos en JSON.

## Variables de entorno

| Variable | Dónde | Descripción |
|----------|-------|-------------|
| `PORT` | Backend | Puerto de la API. Lo define Render. |
| `ORIGEN_WEB` | Backend (Render) | URL del frontend permitida por CORS, con `https://` y sin barra final. |
| `VITE_API_URL` | Frontend (Netlify/Vercel) | URL del backend, sin barra final. |

## Docker

```
cd backend
docker build -t tiendasimple-backend .
docker run -p 3000:3000 tiendasimple-backend
```
