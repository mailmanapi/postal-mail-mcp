# MailmanAPI for Hermes

Mail real letters from Hermes: ordinary USPS letters, Certified Mail with the return receipt as a PDF or green card, and postcards. Hermes writes the letter with you and makes a free draft. You read every page and pay by card on a private link. Nothing is printed or mailed before that.

No account, no API key, no printer or stamps. U.S. addresses only.

## Install

```bash
hermes plugins install mailmanapi
hermes plugins enable mailmanapi
```

Start a new session and ask, for example:

> Mail a letter to my grandmother in Tampa. I'll tell you what to write.

> Send my landlord a certified letter asking for my $1,450 deposit back.

> Has the letter I paid for on Tuesday been delivered?

## What it costs

You pay for each letter, with postage, printing and the envelope included. One page of Certified Mail is $9.80, $13.16 with the return receipt as a PDF or $16.04 with the paper green card. First-Class costs much less. Hermes can quote any letter before it makes a draft, and the approval page shows the same total. Drafts are free. All prices: [mailmanapi.com/rates](https://mailmanapi.com/rates?ref=hermes)

After you pay, you have 30 minutes to cancel.

## What's in it

This is an Agent Plugins v1 package with configuration only: `plugin.json`, `mcp.json` and two skills. It has no code of its own.

- `mailmanapi:mail-a-letter`: from the first sentence to the approval link.
- `mailmanapi:certified-mail`: which service gives which proof, and what to check before a formal notice goes out.

The tools come from MailmanAPI's MCP server at `https://mailmanapi.com/mcp`. These work without an account:

| Tool | What it does |
| --- | --- |
| `list_mail_types` | Services, sizes and one-page prices |
| `quote_mail` | The exact price of one piece of mail |
| `send_mail` | Makes a free draft and returns the approval link. It doesn't mail or charge anything. |
| `get_mail` | Where a letter is, with its tracking number |
| `draft_letters` | One letter for each row of a list, one link for all of them |
| `change_letters` | Changes letters that aren't paid for yet |
| `draft_contractor_notice` | A Florida Notice to Owner or a California preliminary notice, from the facts of the job |
| `bundle_approvals` | One link to pay for several drafts |

The server also lists `list_mail`, `cancel_mail`, `verify_address`, `get_balance` and `approve_mail`. `approve_mail` pays from a prepaid balance and needs an API key. This package sends none, so it can't spend anything.

## Approvals

The package marks the server `untrusted`, so Hermes asks you before every MailmanAPI tool call until you allow that tool. In unattended runs Hermes refuses the calls unless the tool is on your allowlist.

## Where your data goes

- Tool calls go over HTTPS to `mailmanapi.com` and nowhere else. The package stores nothing on your computer.
- MailmanAPI gets the letter, the names and addresses, and the options you chose. It doesn't get your chat.
- To check addresses, print and mail, it passes the letter and both addresses to its print partner. You pay on a Stripe page, and MailmanAPI never sees your card number.
- The tools run on MailmanAPI's server, so the commit pinned in the catalog doesn't cover them.

[Privacy](https://mailmanapi.com/privacy) · [Terms](https://mailmanapi.com/terms) · support@mailmanapi.com

MIT License.
