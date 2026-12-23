import assert from "node:assert/strict";
import { spawn, execFileSync } from "node:child_process";
import { createServer } from "node:http";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

const bin = fileURLToPath(new URL("../bin/postal-mail-mcp.js", import.meta.url));

test("passes messages to the server and answers on stdout only", async () => {
  const seen = [];
  const server = createServer((req, res) => {
    let body = "";
    req.on("data", d => { body += d; }).on("end", () => {
      if (req.method !== "POST") return res.writeHead(204).end();
      const m = JSON.parse(body); seen.push([m.method, req.headers.authorization]);
      if (m.id === undefined) return res.writeHead(202).end();
      res.writeHead(200, { "Content-Type": "application/json" }).end(JSON.stringify({ jsonrpc: "2.0", id: m.id, result: m.method === "initialize" ? { protocolVersion: "2025-06-18" } : { tools: [{ name: "send_mail" }] } }));
    });
  });
  await new Promise(r => server.listen(0, "127.0.0.1", r));
  const child = spawn(process.execPath, [bin, "--url", `http://127.0.0.1:${server.address().port}/mcp`], { env: { ...process.env, MAILMANAPI_KEY: "mm_test_abc" } });
  let out = "";
  child.stdout.on("data", d => { out += d; });
  const done = new Promise(r => child.on("close", r));
  child.stdin.end([{ jsonrpc: "2.0", id: 1, method: "initialize", params: {} }, { jsonrpc: "2.0", method: "notifications/initialized" }, { jsonrpc: "2.0", id: 2, method: "tools/list" }].map(m => JSON.stringify(m)).join("\n") + "\n");
  assert.equal(await done, 0);
  server.close();
  const lines = out.trim().split("\n").map(l => JSON.parse(l));
  assert.deepEqual(lines.map(l => l.id).sort(), [1, 2]);
  assert.equal(lines.find(l => l.id === 2).result.tools[0].name, "send_mail");
  assert.ok(seen.every(([, auth]) => auth === "Bearer mm_test_abc"));
});

test("says its version and how to use it", () => {
  assert.match(execFileSync(process.execPath, [bin, "--version"], { encoding: "utf8" }), /^\d+\.\d+\.\d+\n$/);
  assert.match(execFileSync(process.execPath, [bin, "--help"], { encoding: "utf8" }), /"postal-mail-mcp"/);
});
