FROM node:26-alpine
WORKDIR /fort
COPY package.json LICENSE ./
COPY server server
COPY web web
RUN mkdir -p /data && chown node:node /data
USER node
ENV FORT_DATA=/data NODE_ENV=production
VOLUME /data
EXPOSE 4300 4301
HEALTHCHECK CMD wget -qO- http://127.0.0.1:4300/api/door >/dev/null || exit 1
CMD ["node", "server/index.mjs"]
