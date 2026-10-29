# Image dev dùng chung cho service "app" (Vite) và "tools" (script dữ liệu, test).
FROM node:lts-slim

# Khớp UID/GID của user trong container với user trên máy (Linux) để file tạo ra không bị thuộc root.
ARG HOST_UID=1000
ARG HOST_GID=1000

RUN set -eux; \
    if [ "$HOST_GID" != "1000" ]; then groupmod -o -g "$HOST_GID" node; fi; \
    if [ "$HOST_UID" != "1000" ]; then usermod -o -u "$HOST_UID" node; fi; \
    mkdir -p /app/node_modules; \
    chown -R node:node /app /home/node

ENV NPM_CONFIG_UPDATE_NOTIFIER=false \
    NPM_CONFIG_FUND=false \
    NPM_CONFIG_AUDIT=false

COPY docker/dev-entrypoint.sh /usr/local/bin/dev-entrypoint
RUN chmod 755 /usr/local/bin/dev-entrypoint

WORKDIR /app
USER node

ENTRYPOINT ["dev-entrypoint"]
CMD ["npm", "run", "dev"]
