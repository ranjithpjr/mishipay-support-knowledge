# Flying Tiger

Jira organization: `Flying Tiger`. Project SRV, status category Done.

This is the largest organization on Support Desk. A different organization, `Flying tiger Azdea`, is in [flying-tiger-azdea.md](flying-tiger-azdea.md) (151 closed tickets in the extract). Do not merge them. Whether Azdea is the same retailer is **unconfirmed**.

Closed tickets: **10,368** (Jira count for `Organizations = "Flying Tiger"` and status category Done).

These 10,368 tickets were not read one by one. Search totals below are Jira counts. They are **not a partition**: adding them does not equal 10,368, and some queries overlap. A sample of 100 most recently updated closed tickets was read for the current mix.

The project window for all closed Support Desk tickets is 24 Jan 2020 through 9 Dec 2026 (Asia/Calcutta). Flying Tiger’s own first and last ticket were not enumerated separately. The recent sample is from Dec 2026.

## Products in a sample of 100 recently updated tickets

| Issue Category | Tickets in the sample |
| --- | --- |
| Kiosk | 66 |
| Others | 8 |
| Promotions/Offers | 6 |
| Dashboard | 6 |
| Cash Desk | 4 |
| Login/Sign up | 3 |
| Infrastructure | 3 |
| Payments | 2 |
| POS Log | 2 |

Recent subjects are ServiceNow incidents: kiosk card terminal, barcode scanner, receipt printer, and cash desk. Scan & Go and mPOS are not the bulk of this sample. Historical category search totals (not reconciled) include Kiosk 2,657, Others 4,522, Payments 1,377, Login/Sign up 917, Promotions/Offers 606, Infrastructure 514, Dashboard 410, Cash Desk 234, category not set 193, Scan/Basket 184, POS Log 35, Scan & Go 23, mPOS 1.

## Repeated issues (search totals)

- Card terminal: **1,684** tickets whose summary matches `card terminal`.
- Payment terminal running offline: **1,294** tickets whose summary matches `running offline`.
- Payment, card terminal, or PED: **3,347**. This overlaps the card-terminal search.
- Receipt printer: **71** tickets whose summary matches `receipt printer`. A broader `printer` search returned 89.

## Fixes written on tickets that were opened

- Card terminal not taking payment ([SRV-124749](https://mishipay.atlassian.net/browse/SRV-124749)): the only comment is a request to connect and troubleshoot. No fix is written. Resolution field: Done.
- New card terminal fitted but not taking payment ([SRV-124648](https://mishipay.atlassian.net/browse/SRV-124648)): the comment says the store was called and it was a device setup issue, then resolved. The setup steps are not written.
- Card terminal with a swollen battery that needed replacement ([SRV-124678](https://mishipay.atlassian.net/browse/SRV-124678)): the thread says the ServiceNow ticket was closed and that they would report when a replacement arrived. Replacement steps are not written.
- Network error, payments over £25 refused, store GB01064 ([SRV-124623](https://mishipay.atlassian.net/browse/SRV-124623)): support asked the store to restart the terminal and the kiosk. The store later said the devices were working. The restart was the advice given. It is **unconfirmed** as the cause.
- Receipt printer not printing, orange error ([SRV-124586](https://mishipay.atlassian.net/browse/SRV-124586)): support wrote that the printer was detecting the inner cover as open, and asked the store to reseat the paper and close the inner Epson lid until both sides click. Store confirmation was not in the comments that were read.

Most ServiceNow copies in the recent sample are closed as Done without a written fix. Do not treat a closed status as the remedy.

## Comment pass, 9 Dec 2026 (Asia/Calcutta)

Jira still has **10,368** closed Flying Tiger tickets. This pass read comments on **1,961** of them.

Read:

- Every closed ticket created from 1 Jan 2026 through 30 Sep 2026: **1,561** (780 in January–March, 345 in April–June, 436 in July–September).
- **400** closed tickets created from 1 Oct 2026, keys [SRV-123483](https://mishipay.atlassian.net/browse/SRV-123483) through [SRV-124060](https://mishipay.atlassian.net/browse/SRV-124060).

Of those 1,961, **1,783** had at least one comment and **178** had none. On **70** tickets Jira returned only the newest 10 comments. Older comments on those 70 were not read.

Not read, and still **unconfirmed** from comments:

- **7,954** closed tickets created before 1 Jan 2026 (2,056 created in 2025, and 5,898 created before 2025).
- **453** closed tickets created on or after 1 Oct 2026 with a key after SRV-124060.

Counts below are tickets inside this 1,961, not inside all 10,368. What those comments say:

- **Restart.** Comments ask the store to restart the kiosk and the card terminal, check the store internet connection, and restart the router ([SRV-122885](https://mishipay.atlassian.net/browse/SRV-122885)). On 37 tickets in this slice a comment says to turn the card terminal off for a few minutes by removing the battery and putting it back, and to say if the issue is still there ([SRV-122878](https://mishipay.atlassian.net/browse/SRV-122878)). Those are the steps the comment states. A later comment on some of the same tickets says the issue is resolved and the ticket is being closed. That close line does not say the restart or the battery step was the cause.
- **Closed with no reply.** On 27 tickets a comment says there was no reply, so the ticket is being closed on the assumption that the issue is fixed ([SRV-123419](https://mishipay.atlassian.net/browse/SRV-123419)). That assumption is **unconfirmed**.
- **Store called.** On 24 tickets a comment says the store was called. On [SRV-123438](https://mishipay.atlassian.net/browse/SRV-123438) a Teams message and the phone call got no response, and a later comment says the store had the system up and running.
- **Wrong staff ID.** [SRV-120973](https://mishipay.atlassian.net/browse/SRV-120973): the logs showed a wrong staff ID at cash-desk login. The comment asks the store to sign in with the correct staff ID. A later comment says the store confirmed it was resolved. The IDs are not copied here.
- **Printer.** On 14 tickets the comment gives these steps: check the cable, power the printer off and on, press Feed, try to reprint, and if it still fails send a photo of the Feed slip ([SRV-122957](https://mishipay.atlassian.net/browse/SRV-122957)). Store confirmation is not in that instruction. [SRV-123457](https://mishipay.atlassian.net/browse/SRV-123457): Android asks which app may use the Epson TM-m30III, and the till stalls when that access is not granted cleanly. The comment does not state a completed fix.
- **Scanner.** On 10 tickets, including [SRV-123693](https://mishipay.atlassian.net/browse/SRV-123693), the comment says to restart the devices once, and that this should help with scanner and permission issues. That is the next step the comment states.
- **Swish.** Seven tickets in this slice name Swish. On [SRV-122741](https://mishipay.atlassian.net/browse/SRV-122741) the comment says Swish payments are failing and, until that is resolved, to guide shoppers to other payment modes. A later comment says the payment provider confirmed the issue was resolved, MishiPay verified it, and Swish payments were processing again.
- **Stripe payout.** [SRV-120980](https://mishipay.atlassian.net/browse/SRV-120980): the Norway Stripe payout was fixed, and the comment says the payout is on 29 Dec. [SRV-122897](https://mishipay.atlassian.net/browse/SRV-122897): Stripe does not process payouts on Saturday and Sunday, so Friday 17 July transactions were deposited later. The comment asks the store to verify.
- **Offline price override.** [SRV-124007](https://mishipay.atlassian.net/browse/SRV-124007): one Flying Tiger offline order. Staff raised an item’s price with a price override and a promotion applied to the same item. The POS file then had a negative line discount and an incorrect price including tax. The comment says normal catalogue sales, promo-only transactions, online checkout, and non-Flying Tiger retailers were unaffected. The stated cause: during offline synchronisation the server rebuilt the basket and the promotion from `pricing_guidance`, which could still hold the original catalogue price instead of the overridden price, and that mismatch produced the wrong discount. The stated resolution: a server-side fix was deployed for Flying Tiger offline synchronisation. It uses the device’s promotion data when the rebuilt basket discount goes negative, and it uses the overridden selling price for that line. The comment says the fix does not change normal transactions.
- **Worker logins.** On 38 tickets a comment says the users were created and that the worker id and PIN were attached on the ticket ([SRV-122879](https://mishipay.atlassian.net/browse/SRV-122879)). Those ids and PINs are not copied here.
- **Large promotion baskets.** [SRV-120990](https://mishipay.atlassian.net/browse/SRV-120990): a large number of promotions, with a large number of items in the basket, is causing problems with the promotion calls. The comment says that if this is a test, use fewer than 10 items in one basket, and that an OCR was raised. The OCR outcome is not in the comments that were read.

Anything not tied to a comment above is **unconfirmed**.
