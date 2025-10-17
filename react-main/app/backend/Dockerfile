FROM node:20

# Crear usuario sin root
RUN useradd --user-group --create-home appuser

# Crear carpeta y asignar permisos
RUN mkdir -p /home/appuser/app/node_modules && chown -R appuser:appuser /home/appuser/app

USER appuser
WORKDIR /home/appuser/app

# Copiar package.json y package-lock.json
COPY --chown=appuser:appuser package*.json ./

# Instalar dependencias
RUN npm install

# Copiar todo el código
COPY --chown=appuser:appuser . .

# Puerto expuesto
EXPOSE 5000

# Comando por defecto
CMD ["node", "index.js"]
