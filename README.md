# postal-mail-mcp

A Claude Code and Codex plugin, an MCP server and an agent skill that let your AI agent send postal mail: physical letters, USPS
Certified Mail and postcards. The agent writes it, you check every page and the price, and you pay by card.
[MailmanAPI](https://mailmanapi.com) prints it, puts it in an envelope with postage and mails it by USPS.

No account, API key or subscription. One page is $1.67 by First-Class Mail, $9.80 by Certified Mail, and $13.16 by
Certified Mail with an electronic return receipt.

## Add it

**Claude Code plugin**, with skills for letters, Certified Mail and PDFs. It uses our hosted server, so nothing runs on
your computer:

```text
/plugin marketplace add mailmanapi/postal-mail-mcp
/plugin install mailmanapi@mailmanapi
```

**Claude Code, only the MCP server**

```sh
claude mcp add --transport http mailmanapi https://mailmanapi.com/mcp
```

**Codex plugin**, the skill and our hosted server:

```sh
codex plugin marketplace add mailmanapi/postal-mail-mcp
codex plugin add mailmanapi@mailmanapi
```

**Codex, only the MCP server**

```sh
codex mcp add mailmanapi --url https://mailmanapi.com/mcp
```

**Gemini CLI**

```sh
gemini extensions install https://github.com/mailmanapi/postal-mail-mcp
```

**Claude Desktop, Cursor, Windsurf and other apps with a JSON config**

```json
{
  "mcpServers": {
    "mailmanapi": { "command": "npx", "args": ["-y", "postal-mail-mcp"] }
  }
}
```

**VS Code** (`.vscode/mcp.json`)

```json
{
  "servers": {
    "mailmanapi": { "command": "npx", "args": ["-y", "postal-mail-mcp"] }
  }
}
```

Does your app take a web address for an MCP server? Then you don't need this package. Use `https://mailmanapi.com/mcp`.
For the Claude and ChatGPT apps, follow the steps at [mailmanapi.com/assistants](https://mailmanapi.com/assistants).

## Try it first

[postal-mail-mcp on Glama](https://glama.ai/mcp/servers/mailmanapi/postal-mail-mcp) lists every tool and its checks, and you
can test the server there with the [MCP Inspector](https://glama.ai/mcp/inspector) before you install it.

## Then ask

- "Mail a letter to my landlord by Certified Mail and ask for my deposit back."
- "What does it cost to send two pages by Certified Mail with a return receipt?"
- "Where is the letter I sent on Monday?"

Your agent gives you a private link to a hosted checkout page. Open it to check the pages and pay. Nothing is printed or charged
before that.

## Skill for other agents

```sh
npx skills add mailmanapi/postal-mail-mcp
```

[`skills/send-postal-mail/SKILL.md`](skills/send-postal-mail/SKILL.md) tells any agent that reads skills how to mail a
letter from start to finish: what to ask, which service fits, and when a Post Office counter is the better choice.

## Tools

| Tool | What it does |
| --- | --- |
| `send_mail` | Prepares a letter or postcard, free, and returns the link where you check it and pay |
| `quote_mail` | Gives the exact price |
| `get_mail` | Says where a letter is, with its tracking number |
| `cancel_mail` | Deletes a draft, or stops a paid letter within 30 minutes |
| `verify_address` | Checks a US address |
| `bundle_approvals` | Puts several letters behind one link, so you pay once |
| `list_mail_types` | Lists what you can send and the starting prices |
| `list_mail`, `get_balance`, `approve_mail` | For API keys: your letters, your balance, and paying from it if you turned that on |

It mails to addresses in the United States.

## With an API key

Set `MAILMANAPI_KEY` in the server's environment. Get one at [mailmanapi.com/developers](https://mailmanapi.com/developers).
A test key goes through every step, and nothing is mailed or charged.

Building in Node or Python instead? See [mailmanapi-js](https://github.com/mailmanapi/mailmanapi-js) and
[mailmanapi-python](https://github.com/mailmanapi/mailmanapi-python).

## License

MIT. Questions: support@mailmanapi.com
