FROM node:20

# Crear usuario no root
RUN useradd -m appuser

# Crear directorio de trabajo y asignarle permisos
WORKDIR /home/appuser/app
RUN chown -R appuser:appuser /home/appuser/app

# Copiar package.json y package-lock.json (si existe)
COPY package*.json ./

# Instalar dependencias **como root**
RUN npm install

# Copiar todo el código **como appuser**
COPY --chown=appuser:appuser . .

# Cambiar a usuario no root
USER appuser

# Exponer puerto
EXPOSE 5000

# Comando por defecto
CMD ["node", "index.js"]
