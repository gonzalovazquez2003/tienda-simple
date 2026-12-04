# TiendaSimple

Catálogo de productos de una tienda online ficticia. Trabajo Práctico Nro 2 (Integrador) de Tecnologías Web.

## Enlaces

- **Frontend publicado:** https://tienda-simple-gonzalo.netlify.app
- **Endpoint del backend:** https://tienda-simple-api.onrender.com/api/productos
- **Repositorio de GitHub:** https://github.com/gonzalovazquez2003/tienda-simple
- **Tablero Kanban:** https://github.com/users/gonzalovazquez2003/projects/1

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
