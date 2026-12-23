#!/usr/bin/env node
// A stdio MCP server for clients that start one on your computer. It passes every message to MailmanAPI's own MCP server
// (https://mailmanapi.com/mcp) and back; the bridge is the one in the mailmanapi package.
import { readFileSync } from "node:fs";
import { runBridge, DEFAULT_MCP_URL } from "mailmanapi/bridge";

const args = process.argv.slice(2);
const { version } = JSON.parse(readFileSync(new URL("../package.json", import.meta.url), "utf8"));
const at = args.indexOf("--url");

if (args.includes("--version") || args.includes("-v")) {
  console.log(version);
} else if (args.includes("--help") || args.includes("-h")) {
  console.log(`postal-mail-mcp ${version}: mail real letters by USPS from an AI agent.

Your MCP client starts this for you:
  { "mcpServers": { "mailmanapi": { "command": "npx", "args": ["-y", "postal-mail-mcp"] } } }

Options:
  --url URL    MCP address to use (default ${DEFAULT_MCP_URL})
  --verbose    Say on stderr what it connects to
  --version, --help

Set MAILMANAPI_KEY to use an API key. It works without one.`);
} else if (at !== -1 && !args[at + 1]) {
  console.error("postal-mail-mcp: --url needs an address");
  process.exitCode = 2;
} else {
  await runBridge({ url: at === -1 ? DEFAULT_MCP_URL : args[at + 1], verbose: args.includes("--verbose"), client: `postal-mail-mcp/${version}` });
}
