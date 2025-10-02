FROM caddy:alpine

COPY ./src /usr/share/caddy
COPY ./docker/Caddyfile /etc/caddy/Caddyfile

EXPOSE 8080
