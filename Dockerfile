FROM caddy:alpine

COPY ./src/dist /usr/share/caddy
COPY ./docker/Caddyfile /etc/caddy/Caddyfile

EXPOSE 8080
