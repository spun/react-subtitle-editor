FROM node:lts-alpine@sha256:5f34ae846dc28d3666d2929d94301a3cf79ca946c36f467525ee869dfb171e33 AS development-dependencies-env
COPY . /app
WORKDIR /app
RUN npm ci

FROM node:lts-alpine@sha256:5f34ae846dc28d3666d2929d94301a3cf79ca946c36f467525ee869dfb171e33 AS build-env
COPY . /app/
COPY --from=development-dependencies-env /app/node_modules /app/node_modules
WORKDIR /app
RUN npm run build

FROM docker.io/nginx/nginx-unprivileged:1.31.11-alpine@sha256:7ed6972cf804e680256d3dabe6e60e74eb47ea5ca385e9bb82e49d534cc9d6c5
COPY --from=build-env /app/build/client /usr/share/nginx/html
EXPOSE 8080
