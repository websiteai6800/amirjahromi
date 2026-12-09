FROM node:22

WORKDIR /app

ENV NODE_ENV=development
ENV npm_config_update_notifier=false

COPY package.json package-lock.json* ./
RUN npm install --no-audit --no-fund

COPY . .

EXPOSE 3000 4000
CMD ["node", "server/index.js"]
