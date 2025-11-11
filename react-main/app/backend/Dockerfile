FROM node:20

# Crear un usuario sin permisos de root
RUN useradd -m appuser
WORKDIR /home/appuser/app

# Copiar los archivos de dependencias
COPY package*.json ./

# Instalar dependencias dentro del contenedor (no requiere root)
RUN npm install --no-optional

# Copiar el resto del proyecto
COPY . .

# Dar permisos al usuario
RUN chown -R appuser:appuser /home/appuser/app

# Cambiar al usuario sin root
USER appuser

EXPOSE 5000

CMD ["node", "index.js"]
