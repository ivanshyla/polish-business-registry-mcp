FROM node:22-alpine
WORKDIR /app
COPY package.json bridge.mjs ./
ENV MCP_ENDPOINT=https://ranking.cleanwhale.pl/mcp
ENTRYPOINT ["node", "/app/bridge.mjs"]
