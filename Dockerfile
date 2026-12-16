FROM node:20-alpine
WORKDIR /app
COPY index.html server.js package.json ./
EXPOSE 8080
CMD ["node","server.js","8080"]
