FROM node:20-bookworm-slim
WORKDIR /app

# OpenSSL para o Prisma
RUN apt-get update && apt-get install -y openssl && rm -rf /var/lib/apt/lists/*

# Instala deps com cache melhor
COPY package*.json ./
RUN npm install

# Copia código e gera Prisma Client
COPY . .
RUN npx prisma generate

EXPOSE 3333

# Aplica migrações e inicia a API
CMD ["sh", "-c", "npx prisma migrate deploy && npm start"]
