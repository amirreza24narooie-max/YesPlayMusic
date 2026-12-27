# MusicLand — build from repo root:  docker build -f server/Dockerfile -t musicland .
FROM node:22-alpine
WORKDIR /app
COPY server/package.json server/server.js ./server/
COPY music-land ./music-land
ENV NODE_ENV=production PORT=8000 DB_PATH=/app/data/db.json
RUN mkdir -p /app/data && chown node:node /app/data
VOLUME ["/app/data"]
EXPOSE 8000
USER node
CMD ["node", "server/server.js"]
