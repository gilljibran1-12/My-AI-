FROM node:8
WORKDIR /app
COPY server.js .
CMD ["node", "server.js"]
RUN npm install
copy package.json
