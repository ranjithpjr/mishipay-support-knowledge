This repository is the MishiPay Support Desk knowledge base.

# Support Desk closed-ticket knowledge base

Read-only extract from Jira project **SRV** (Support Desk), a Jira Service Management project on mishipay.atlassian.net. Confluence space SRV1 was not used. Nothing was created or edited in Jira or Confluence.

Use this when a new ticket arrives: find the retailer, match the product and symptom, then open the cited issue before treating a fix as known.

## Counts and window

| | |
| --- | --- |
| Closed tickets | **15,713** (status category Done) |
| Status | Resolved 13,563; Canceled 1,898; Closed 252 |
| Window | 24 Jan 2020 through 9 Dec 2026 (Asia/Calcutta), from the oldest created closed ticket to the newest resolved ticket |
| Flying Tiger | 10,368 |
| Every other organization | 5,083, of which 5,081 were read |
| In neither organization query | 262 |

`Organizations = "Flying Tiger"` and `Organizations != "Flying Tiger"` do not cover the 15,713. **262 tickets match neither query.** Whether those have a blank organization is **unconfirmed**.

Two non-Flying Tiger tickets were not retrieved (one created in 2021, one in 2023 Q2). A search for organizations outside the list below returned only tickets with an empty organization, and those were already in the extract. No extra retailer name turned up.

Retailer is the Jira **Organizations** field. Issue Category is the product or area when it was filled in (kiosk, cash desk, mPOS, Scan & Go, dashboard, and others).

## How to use this for a new ticket

1. Take the retailer from the organization on the ticket, or from the store if the ticket is not filed yet.
2. Open that retailer’s page below. Flying Tiger is separate from Flying tiger Azdea.
3. Match the product (kiosk, cash desk, mPOS, Scan & Go, dashboard) and the symptom.
4. Read **Fixes written on the ticket** first. That text is taken from a comment or the root-cause field. The resolution-field names (Done, Duplicate, Not an issue, and so on) only say how Jira classified the close.
5. Open the example issue keys before reusing a fix. If the page says the fix is unconfirmed, the ticket was closed without a written remedy.
6. If the retailer is not listed, it did not appear as an organization on a closed SRV ticket in this pass.

SQL and database-access tickets are not automation sources. They are noted where they showed up: Grandiose [SRV-121948](https://mishipay.atlassian.net/browse/SRV-121948) (failed orders were reshipped) and MishiPay [SRV-111062](https://mishipay.atlassian.net/browse/SRV-111062) (slow item-scan queries). A summary search for `sql`, `database access`, or `db access` returned 2 closed tickets.

## Top repeated issues

1. **Flying Tiger kiosk card terminal** not taking payment. Summary search: 1,684. Written fixes differ by ticket: device setup after a new terminal ([SRV-124648](https://mishipay.atlassian.net/browse/SRV-124648)); restart suggested and the store later said devices were working ([SRV-124623](https://mishipay.atlassian.net/browse/SRV-124623)); many closes have no written fix ([SRV-124749](https://mishipay.atlassian.net/browse/SRV-124749)).
2. **Flying Tiger payment terminal running offline.** Summary search: 1,294. The restart note above is the only offline-style thread that was opened.
3. **Flying Tiger receipt printer.** Summary search: 71. One ticket says the printer detected the inner cover as open ([SRV-124586](https://mishipay.atlassian.net/browse/SRV-124586)).
4. **Event Network** quick items, mPOS terminals, new-store setup, and missing sales. Missing sales were fixed by reshipping the poslog ([SRV-124301](https://mishipay.atlassian.net/browse/SRV-124301)). Quick items were a catalog update ([SRV-120697](https://mishipay.atlassian.net/browse/SRV-120697)).
5. **Grandiose self-checkout sales not in NAV.** The dashboard matched the card settlement; the comment says retailer IT still had to post it into NAV ([SRV-118114](https://mishipay.atlassian.net/browse/SRV-118114)).
6. **MishiPay organization alerts**, not a retailer: “Record Create Order Event Failed” (88) and held-message mail (62). One create-order ticket blames payment latency ([SRV-115589](https://mishipay.atlassian.net/browse/SRV-115589)). That cause was not confirmed for the whole group.
7. **Dubai Duty Free** prod file-processing errors (64, example [SRV-115239](https://mishipay.atlassian.net/browse/SRV-115239)) and kiosk printer alerts. The fix is unconfirmed.
8. **Carters Scan & Go new-store setup** ([SRV-120282](https://mishipay.atlassian.net/browse/SRV-120282)). Steps not written.
9. **The Florist barcode creation** ([SRV-122175](https://mishipay.atlassian.net/browse/SRV-122175)). Steps not written.
10. **My Saloon** new dashboard accounts and locations. Root-cause fields say account or store creation ([SRV-119196](https://mishipay.atlassian.net/browse/SRV-119196)).
11. **MLSE** incomplete Yellow Dog data and gift cards at store RSA ([SRV-118775](https://mishipay.atlassian.net/browse/SRV-118775), [SRV-117799](https://mishipay.atlassian.net/browse/SRV-117799)). Fix not written.
12. **MUJI** receipts, discounts, and missing sales. One receipt ticket says more information was shared ([SRV-109966](https://mishipay.atlassian.net/browse/SRV-109966)).

## Retailers

Counts are closed tickets read for that organization, except Flying Tiger, which is the Jira count. Dates are created dates in Asia/Calcutta. A ticket with two organizations is counted on both pages (2 tickets).

| Retailer | Closed tickets | Created | Page |
| --- | ---: | --- | --- |
| Flying Tiger | 10,368 | see page | [flying-tiger.md](retailers/flying-tiger.md) |
| MishiPay (not a retailer) | 1,369 | 28 Oct 2020 – 04 Dec 2026 | [mishipay.md](retailers/mishipay.md) |
| Event Network | 725 | 08 Nov 2022 – 08 Dec 2026 | [event-network.md](retailers/event-network.md) |
| Grandiose | 627 | 28 Jun 2024 – 23 Jul 2026 | [grandiose.md](retailers/grandiose.md) |
| Dubai Duty Free | 346 | 04 Dec 2023 – 26 Oct 2026 | [dubai-duty-free.md](retailers/dubai-duty-free.md) |
| MUJI | 299 | 13 Oct 2020 – 09 Oct 2026 | [muji.md](retailers/muji.md) |
| Stellar | 186 | 07 Apr 2022 – 23 Jan 2025 | [stellar.md](retailers/stellar.md) |
| Flying tiger Azdea | 151 | 15 Oct 2023 – 29 Nov 2026 | [flying-tiger-azdea.md](retailers/flying-tiger-azdea.md) |
| MLSE | 116 | 19 Feb 2024 – 02 Dec 2026 | [mlse.md](retailers/mlse.md) |
| Paradies | 98 | 08 May 2021 – 17 Oct 2025 | [paradies.md](retailers/paradies.md) |
| My Saloon | 92 | 30 May 2023 – 30 May 2025 | [my-saloon.md](retailers/my-saloon.md) |
| Virgin | 85 | 15 Jun 2022 – 09 Jul 2024 | [virgin.md](retailers/virgin.md) |
| Walmart | 82 | 21 Feb 2025 – 05 Nov 2026 | [walmart.md](retailers/walmart.md) |
| Kiko Milano | 81 | 12 May 2025 – 12 Oct 2026 | [kiko-milano.md](retailers/kiko-milano.md) |
| Hudson | 77 | 23 Jun 2023 – 02 Dec 2026 | [hudson.md](retailers/hudson.md) |
| Eroski | 58 | 07 Oct 2020 – 02 Nov 2024 | [eroski.md](retailers/eroski.md) |
| seventh heaven | 57 | 05 Nov 2025 – 02 Nov 2026 | [seventh-heaven.md](retailers/seventh-heaven.md) |
| Eighteen degrees | 53 | 06 Nov 2023 – 12 Aug 2025 | [eighteen-degrees.md](retailers/eighteen-degrees.md) |
| Carters | 50 | 07 Feb 2023 – 20 Nov 2026 | [carters.md](retailers/carters.md) |
| Nude Foods Market | 50 | 23 Sep 2021 – 27 Oct 2022 | [nude-foods-market.md](retailers/nude-foods-market.md) |
| Loves | 48 | 23 Sep 2022 – 23 Jul 2024 | [loves.md](retailers/loves.md) |
| Avolta HMS host | 46 | 13 Jul 2026 – 09 Dec 2026 | [avolta-hms-host.md](retailers/avolta-hms-host.md) |
| The Florist | 39 | 19 Jan 2026 – 29 Jun 2026 | [the-florist.md](retailers/the-florist.md) |
| Vengo | 39 | 10 Feb 2026 – 20 Jul 2026 | [vengo.md](retailers/vengo.md) |
| Pantree | 33 | 10 Oct 2022 – 02 Apr 2024 | [pantree.md](retailers/pantree.md) |
| Imtiaz Al Arabia Co | 32 | 20 May 2026 – 30 Nov 2026 | [imtiaz-al-arabia-co.md](retailers/imtiaz-al-arabia-co.md) |
| Natures Lab | 25 | 02 Sep 2025 – 01 Dec 2026 | [natures-lab.md](retailers/natures-lab.md) |
| Lagardere | 20 | 24 Jan 2020 – 20 Apr 2021 | [lagardere.md](retailers/lagardere.md) |
| IKEA | 19 | 04 Mar 2026 – 19 Nov 2026 | [ikea.md](retailers/ikea.md) |
| Decathlon | 16 | 10 Nov 2020 – 19 Sep 2022 | [decathlon.md](retailers/decathlon.md) |
| Evokes Cuisine | 16 | 17 Apr 2023 – 18 Dec 2023 | [evokes-cuisine.md](retailers/evokes-cuisine.md) |
| BWG | 15 | 16 Oct 2020 – 21 Jun 2023 | [bwg.md](retailers/bwg.md) |
| Dufry | 15 | 05 Oct 2020 – 09 Aug 2021 | [dufry.md](retailers/dufry.md) |
| Bernardi | 13 | 20 Jan 2026 – 03 Dec 2026 | [bernardi.md](retailers/bernardi.md) |
| Emma's Garden | 13 | 22 Aug 2022 – 05 Jun 2024 | [emmas-garden.md](retailers/emmas-garden.md) |
| WH Smith | 10 | 17 Nov 2025 – 21 Jul 2026 | [wh-smith.md](retailers/wh-smith.md) |
| Unassigned organization | 7 | 08 Jun 2020 – 03 Nov 2020 | [unassigned.md](retailers/unassigned.md) |
| Blooming wear | 7 | 04 Sep 2023 – 06 Nov 2023 | [blooming-wear.md](retailers/blooming-wear.md) |
| Fast Eddy's | 7 | 20 Sep 2020 – 05 Jan 2023 | [fast-eddys.md](retailers/fast-eddys.md) |
| Flash Facial | 7 | 25 Mar 2026 – 26 Nov 2026 | [flash-facial.md](retailers/flash-facial.md) |
| SPAR | 7 | 20 Jul 2021 – 08 Oct 2021 | [spar.md](retailers/spar.md) |
| Gillans | 6 | 07 Nov 2024 – 24 Mar 2026 | [gillans.md](retailers/gillans.md) |
| Goloso | 6 | 30 May 2022 – 03 May 2023 | [goloso.md](retailers/goloso.md) |
| Picwic | 5 | 28 Jul 2020 – 29 Oct 2020 | [picwic.md](retailers/picwic.md) |
| Dar Al-Amirat | 4 | 28 Jan 2025 – 12 May 2025 | [dar-al-amirat.md](retailers/dar-al-amirat.md) |
| Emma Sleep | 4 | 28 Apr 2022 – 22 May 2023 | [emma-sleep.md](retailers/emma-sleep.md) |
| Decathlon CZ | 3 | 27 Jan 2021 – 28 Jan 2021 | [decathlon-cz.md](retailers/decathlon-cz.md) |
| Desigual | 3 | 27 Apr 2021 – 01 Sep 2021 | [desigual.md](retailers/desigual.md) |
| SSP | 3 | 12 Apr 2024 – 23 Aug 2024 | [ssp.md](retailers/ssp.md) |
| Badiani | 2 | 14 Nov 2022 – 22 May 2023 | [badiani.md](retailers/badiani.md) |
| Dimona | 2 | 25 Jan 2023 – 28 Feb 2023 | [dimona.md](retailers/dimona.md) |
| Reitan - 7-Eleven | 2 | 29 Oct 2021 – 27 Sep 2022 | [reitan-7-eleven.md](retailers/reitan-7-eleven.md) |
| STO | 2 | 23 Sep 2022 – 17 Oct 2022 | [sto.md](retailers/sto.md) |
| Auto Technologies (not confirmed as a retailer) | 1 | 31 Mar 2026 | [auto-technologies.md](retailers/auto-technologies.md) |
| marketing-emails (mail channel, not a retailer) | 1 | 09 Oct 2026 | [marketing-emails.md](retailers/marketing-emails.md) |
| Nedap (not confirmed as a retailer) | 1 | 19 Oct 2020 | [nedap.md](retailers/nedap.md) |
| PrintPlus (not confirmed as a retailer) | 1 | 20 May 2024 | [print-plus.md](retailers/print-plus.md) |
| Relay | 1 | 12 Dec 2020 | [relay.md](retailers/relay.md) |

Names are the organization strings in Jira, including `Loves`, `eventnetwork.com`, and `Flying tiger Azdea`.

## Unconfirmed

- The 262 tickets in neither organization query.
- The 2 non-Flying Tiger tickets that were not retrieved.
- Operational fixes on any page that does not quote a comment or root-cause field.
- Flying Tiger category totals, which do not add up to 10,368.
- Whether `Flying tiger Azdea` is the same retailer as Flying Tiger.
- Empty-organization tickets whose summaries mention Decathlon or OnePay. See [unassigned.md](retailers/unassigned.md). They are not filed under Decathlon.

## Support Desk agent

The agent in [support-desk](support-desk/) drafts a reply from the matching retailer page. It reads this repository only. It does not call Jira, post a comment, or send email. If the page does not confirm a fix, the draft says so.

From this repository:

```bash
cd support-desk
npx --yes "@grok/agent-sdk@0.7.8" tool call draft-reply --input '{"retailer":"Flying Tiger","symptom":"kiosk card terminal not taking payment"}'
```

Example: Flying Tiger, kiosk card terminal not taking payment, with the comment on SRV-124749. The draft uses that comment and `retailers/flying-tiger.md`. Product is Kiosk. It cites SRV-124749, SRV-124648, and SRV-124623. Jyoti Jha wrote “Could we connect to troubleshoot this issue?” The draft says that comment states the next step: connect to troubleshoot. The fix is unconfirmed, so the sendable reply does not include repair steps. The page’s restart note on SRV-124623 stays unconfirmed.

```text
Retailer: Flying Tiger
Product: Kiosk
Symptom: kiosk card terminal not taking payment
Fix unconfirmed: yes

Cited issues:
SRV-124749, SRV-124648, SRV-124623

Ticket comments:
Jyoti Jha: Could we connect to troubleshoot this issue?
This comment states the next step: connect to troubleshoot. It does not state a confirmed fix.

Draft:
Hello, thank you for reporting this: kiosk card terminal not taking payment. We do not have a confirmed fix, so this reply does not include repair steps. The next step written in the ticket comment is: connect to troubleshoot.

What to check first:
Jyoti Jha's comment states the next step: connect to troubleshoot. No confirmed check is written on the page. SRV-124623: support asked the store to restart the terminal and the kiosk. The page does not confirm this as the fix. The page says: Do not treat a closed status as the remedy.
```

To open the local playground, run `npx --yes "@grok/agent-sdk@0.7.8" dev` from `support-desk` and ask the same question. A model reply needs a Cursor credential. The tool call above does not.

When a new SRV ticket arrives, the hosted schedule `srv-watch` reads Jira every five minutes and posts the draft to the private Slack channel `support-drafts`. It reads the ticket comments and the retailer page. The message contains the ticket key and link, the retailer, the product, the symptom, the comments, a short reply, what to check first, the cited issue keys, and whether the fix is unconfirmed. When a comment states the next step, the draft says so. The read uses the ticket summary, the Organizations field, and the comment text. It does not comment on a ticket, transition it, or edit it. A ticket key that was already posted is skipped. The same draft can be sent by hand to `POST /v1/channels/srv-ticket/ticket` or `post-draft` with `ticketKey`, `retailer`, and `symptom`.

A ticket is tracked after that draft is posted. On later runs the schedule searches SRV issues updated since the last check. For a tracked ticket it reads comments and the field history, and compares them with the comment ids and field changes it stored. A new comment or field change is posted to `support-drafts` with what changed and a suggestion taken only from that comment and the retailer page. The person named is the new assignee when the assignee field changed, otherwise the current assignee, otherwise the comment author. The post tags a Slack user when one profile email matches, or when one Slack real name or display name is exactly the same. If nobody matches, or more than one person matches, the post writes the Jira name and does not tag. Description text is not included. The schedule does not comment on or edit the ticket.
