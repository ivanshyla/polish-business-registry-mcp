#!/usr/bin/env node
// Minimal zero-dependency stdio <-> Streamable HTTP MCP bridge
// for https://ranking.cleanwhale.pl/mcp (used by Glama, Smithery & stdio MCP clients).

import readline from 'node:readline';

const ENDPOINT = process.env.MCP_ENDPOINT || 'https://ranking.cleanwhale.pl/mcp';

const rl = readline.createInterface({ input: process.stdin, crlfDelay: Infinity });

rl.on('line', async (line) => {
  const trimmed = line.trim();
  if (!trimmed) return;

  let msg;
  try {
    msg = JSON.parse(trimmed);
  } catch (_) {
    process.stdout.write(JSON.stringify({
      jsonrpc: '2.0',
      id: null,
      error: { code: -32700, message: 'Parse error' },
    }) + '\n');
    return;
  }

  try {
    const res = await fetch(ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
        'User-Agent': 'polish-business-registry-mcp-bridge/1.1.0',
      },
      body: JSON.stringify(msg),
    });

    if (res.status === 202 || res.status === 204) return;
    const text = await res.text();
    if (text && text.trim()) {
      process.stdout.write(text.trim() + '\n');
    }
  } catch (err) {
    if (msg && msg.id !== undefined) {
      process.stdout.write(JSON.stringify({
        jsonrpc: '2.0',
        id: msg.id,
        error: { code: -32000, message: `Upstream MCP error: ${err.message}` },
      }) + '\n');
    }
  }
});
