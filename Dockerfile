FROM node:26.12.1-alpine AS dependencies

WORKDIR /app

COPY package.json package-lock.json ./
COPY packages ./packages
COPY patches ./patches
RUN npm ci

FROM dependencies AS foldkit-build
COPY . .
# Keep the two memory-intensive builds from overlapping on Compose hosts.
RUN --mount=type=cache,id=creaseui-site-build,sharing=locked,target=/tmp/creaseui-build-lock \
    CREASEUI_SITE_VARIANT=legacy npm run build

FROM dependencies AS effect-build
COPY effect-ui/package.json effect-ui/package-lock.json ./effect-ui/
COPY effect-ui/patches ./effect-ui/patches
RUN npm --prefix effect-ui ci
COPY . .
RUN --mount=type=cache,id=creaseui-site-build,sharing=locked,target=/tmp/creaseui-build-lock \
    npm --prefix effect-ui run build && npm --prefix effect-ui run registry:build

FROM nginx:1.30.6-alpine AS runtime

RUN apk upgrade --no-cache \
    && apk add --no-cache "brotli-libs>=1.2.1"

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]

FROM runtime AS foldkit
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=foldkit-build /app/dist /usr/share/nginx/html

FROM runtime AS effect-ui
COPY effect-ui/nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=effect-build /app/effect-ui/dist /usr/share/nginx/html
COPY --from=effect-build /app/effect-ui/.registry /usr/share/nginx/html/.registry
