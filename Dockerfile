# Usar imagem oficial do Node
FROM node:20

# Criar diretório de trabalho
WORKDIR /app

# Copiar package.json e instalar dependências
COPY package*.json ./
RUN yarn install

# Copiar código da aplicação
COPY . .

# Gerar cliente do Prisma
RUN yarn prisma generate


# Expor a porta do NestJS
EXPOSE 3333

# Rodar a aplicação
CMD ["yarn", "start:dev"]
