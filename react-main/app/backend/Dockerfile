# app/backend/Dockerfile
FROM node:20

# Crear usuario no root
RUN useradd -m appuser

# Definir directorio de trabajo
WORKDIR /home/appuser/app

# Copiar package.json y package-lock.json
COPY package*.json ./

# Instalar dependencias dentro de la imagen
RUN npm install

# Copiar el resto del código
COPY . .

# Cambiar a usuario no root
USER appuser

# Exponer el puerto que usamos
EXPOSE 5000

# Comando por defecto para arrancar el backend
CMD ["node", "index.js"]
