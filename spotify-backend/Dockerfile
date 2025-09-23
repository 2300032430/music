# Backend Dockerfile for spotify-backend (located in spotify-full-stack/spotify-backend)
FROM node:18-alpine

WORKDIR /app

# Copy package files and install dependencies
COPY package*.json ./
RUN npm install --omit=dev

# Copy source code
COPY . .

EXPOSE 5000

CMD ["node", "server.js"]