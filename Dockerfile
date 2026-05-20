FROM node:20-alpine AS runtime
WORKDIR /app
ENV NODE_ENV=production
COPY app/src ./src
COPY app/package*.json ./
EXPOSE 3000
CMD ["node", "src/server.js"]
