---
name: certified-mail
description: Send USPS Certified Mail with tracking and the return receipt as a PDF or on the paper green card, without going to the post office. Use when someone needs proof that a letter was mailed, delivered and signed for, such as a security deposit demand, a credit report dispute, a debt validation letter, a gym or subscription cancellation, an insurance dispute or a formal notice.
license: MIT
---

# Send Certified Mail

Drafting, approving and paying work as in the mail-a-letter skill. This one is for choosing the service and getting the letter right.

## Which one

The choice is the person's. If they haven't said, ask once, with the prices from `list_mail_types` and your pick.

- `certified_err`, with an electronic return receipt: they get USPS's PDF with the signature and the date. Pick it when they may have to show it to a court, a bureau or a bank.
- `certified`, without it: tracking and a signature at delivery, but no copy of the signature.
- `certified_green_card`: the signature comes back on the paper card, by mail. Pick it only when a court, a lease or a contract asks for the card.
- `certified_restricted`: only the person named may sign, and the green card comes back. Not for a company.
- `first_class` is enough when nobody will ever ask for proof. Say that too.

## Before the draft

1. **The address.** Many companies take disputes and cancellations at one address only, often a P.O. box that isn't their headquarters. Use the one in the contract, bill or notice. https://mailmanapi.com/to lists many, each with its source.
2. **The deadline.** Ask what date matters, and whether the letter must be sent or received by then. The envelopes carry no dated postmark and come with no receipt stamped by a clerk. If the rule counts from the postmark, or the day is close, send the person to a Post Office counter.
3. **The letter.** It should name the account, the dates and what the person wants done. Leave out full Social Security and card numbers unless the recipient requires them.

## After they pay

`get_mail` with the `mail_url` shows the tracking number and where the letter is. The PDF with the signature follows delivery, once USPS finishes its record.
