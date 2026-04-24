# Build step
FROM node:20-alpine AS builder

WORKDIR /app
COPY package*.json ./
RUN npm install

COPY . .
RUN npm run build

# Serve step
FROM nginx:alpine
COPY --from=builder /app/dist /usr/share/nginx/html
# React router requires fallback to index.html
RUN sed -i -e '/location \// { N; s/location \/ {/location \/ {\n        try_files $uri $uri\/ \/index.html;/ }' /etc/nginx/conf.d/default.conf

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
