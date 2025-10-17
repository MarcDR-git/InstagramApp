FROM node:20

# Crear usuario sin privilegios
RUN useradd --user-group --create-home appuser

WORKDIR /home/appuser/app

# Copiar solo package.json primero para aprovechar caché
COPY --chown=appuser:appuser package*.json ./

RUN npm install

# Copiar el resto del código (incluyendo /public e index.html)
COPY --chown=appuser:appuser . .

USER appuser

EXPOSE 3000

CMD ["npm", "start"]
