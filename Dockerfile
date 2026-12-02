# syntax=docker/dockerfile:1
ARG NODE_VERSION=26.10.0
FROM node:${NODE_VERSION}-slim AS build
WORKDIR /app
COPY package-lock.json package.json ./
RUN npm ci --include=dev
COPY . .
ARG NEXT_PUBLIC_SITE_URL
ARG NEXT_PUBLIC_NEWSLETTER_URL
ARG NEXT_PUBLIC_API_URL
RUN npm run build

FROM nginx:stable-alpine
COPY --from=build /app/out /usr/share/nginx/html
COPY <<EOF /etc/nginx/conf.d/default.conf
server {
    listen 3000;
    root /usr/share/nginx/html;
    index index.html;
    error_page 404 /404.html;
}
EOF
EXPOSE 3000
