# Usa un'immagine Node.js
FROM node:20

# Imposta la cartella di lavoro dentro il container
WORKDIR /usr/src/app

# Copia package.json e package-lock.json
COPY package*.json ./

# Installa le dipendenze
RUN npm install --production

# Copia il resto del codice (server.js, keycloak.json, ecc.)
COPY . .

# Espone la porta del server Express
EXPOSE 3000

# Comando di avvio
CMD ["node", "server.js"]
