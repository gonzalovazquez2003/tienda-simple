# Imagen base liviana y con versión fija
FROM node:22-alpine

WORKDIR /app

# Primero las dependencias, para aprovechar la caché de capas
COPY package.json package-lock.json ./
RUN npm ci --omit=dev

# Después el código
COPY . .

# Render define la variable PORT; 3000 es el valor por defecto
EXPOSE 3000

CMD ["node", "index.js"]
