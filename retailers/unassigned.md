# Unassigned organization

Jira organization: `(empty)`. Project SRV, status category Done.

The organization field was empty. A brand named in the summary is not treated as the retailer.

Closed tickets in this extract: **7**. Created from 08 Jun 2020 to 03 Nov 2020 (Asia/Calcutta).

## Products and categories

Issue Category as stored. `not set` means the field was empty.

- not set: 7

## What Jira recorded as the resolution

These are resolution-field names, not a description of the fix.

- Done: 6
- Canceled: 1

## Fixes written on the ticket

No comment or root-cause text was retrieved beyond the resolution field. The operational fix is **unconfirmed**.

## Repeated issues

No summary repeats more than once in this extract.

## All tickets

- [SRV-118](https://mishipay.atlassian.net/browse/SRV-118) (08 Jun 2020, category not set, Canceled): labels not recognised (summary is in German). Retailer unconfirmed.
- [SRV-153](https://mishipay.atlassian.net/browse/SRV-153) (11 Aug 2020, category not set, Done): OnePay Credit Card below 42% success rate
- [SRV-158](https://mishipay.atlassian.net/browse/SRV-158) (12 Aug 2020, category not set, Done): Decathlon DE web app error messages. Retailer is unconfirmed because the organization field is empty.
- [SRV-194](https://mishipay.atlassian.net/browse/SRV-194) (05 Oct 2020, category not set, Done): SCAN and GO :München Elisenhof
- [SRV-244](https://mishipay.atlassian.net/browse/SRV-244) (15 Oct 2020, category not set, Done): Update store information for Frankfurt Nordwestzentrum
- [SRV-270](https://mishipay.atlassian.net/browse/SRV-270) (23 Oct 2020, category not set, Done): [OnePay-DoGetStatus] Payment Failed or Incomplete. Response:
- [SRV-308](https://mishipay.atlassian.net/browse/SRV-308) (03 Nov 2020, category not set, Done): double charge at a Decathlon store. Retailer unconfirmed because the organization field is empty.

Anything not tied to a comment, root-cause field, or resolution name above is **unconfirmed**.

## Comment pass, 9 Dec 2026 (Asia/Calcutta)

`Organizations = EMPTY` returned **262** closed tickets. The 7 tickets listed above are not in that 262. Comments were read on all 262 and on all 7.

Of the 262, **113** had at least one comment and **149** had none. On **5** tickets only the newest 10 comments were returned.

- **96** tickets titled “Analytics Issue: Record Item Scan Event Failed” had no comments. **5** titled “Analytics Issue: Payment Captured Event Failed” had no comments. **18** titled “You have new held messages” include one ticket with a comment, and that comment does not state a resolution.
- [SRV-203](https://mishipay.atlassian.net/browse/SRV-203): the comment says MUJI HQ refunded the amount. The organization field is empty, so the retailer on the ticket is still unconfirmed.

The 7 tickets from the extract:

- [SRV-244](https://mishipay.atlassian.net/browse/SRV-244): the store configuration changes were made on production.
- [SRV-194](https://mishipay.atlassian.net/browse/SRV-194): the store was added using the Böblingen Decathlon store as the template, and a later comment says the store is live.
- [SRV-153](https://mishipay.atlassian.net/browse/SRV-153): most OnePay payment failures were HTTP 404 responses. The comment does not state a fix.
- [SRV-118](https://mishipay.atlassian.net/browse/SRV-118): the shopper said the browser does not read the RFID code. No fix is stated. The name, email address, phone number, and address in the comment are not copied here.
- [SRV-270](https://mishipay.atlassian.net/browse/SRV-270): the comment says the ticket was moved to another project. No fix is stated on this ticket.
- [SRV-158](https://mishipay.atlassian.net/browse/SRV-158) has 18 comments, and only the newest 10 were returned. Those comments describe the Scan & Go popups, including a message for a restricted item and a message that would be wrong for an item that has RFID. They do not state a completed fix.
- [SRV-308](https://mishipay.atlassian.net/browse/SRV-308): the double charge was being investigated. The comments read do not say a refund was made.

## Linked OCR and DEP, 9 Dec 2026 (Asia/Calcutta)

**3** closed tickets link to an OCR ticket and **0** link to a DEP ticket. Those linked tickets were read. Where a linked ticket has more than 10 comments, only the newest 10 were returned. A linked ticket being closed is not a fix.

The three OCR links are [SRV-120165](https://mishipay.atlassian.net/browse/SRV-120165) ([OCR-3448](https://mishipay.atlassian.net/browse/OCR-3448)), [SRV-746](https://mishipay.atlassian.net/browse/SRV-746) ([OCR-419](https://mishipay.atlassian.net/browse/OCR-419)), and [SRV-800](https://mishipay.atlassian.net/browse/SRV-800) ([OCR-499](https://mishipay.atlassian.net/browse/OCR-499)).

The linked comments do not state what changed, so the fix is **unconfirmed**.
