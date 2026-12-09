# Stellar

Jira organization: `Stellar`. Project SRV, status category Done.

Closed tickets in this extract: **186**. Created from 07 Apr 2022 to 23 Jan 2025 (Asia/Calcutta).

## Products and categories

Issue Category as stored. `not set` means the field was empty.

- Payments: 86
- Others: 41
- Kiosk: 34
- Scan/Basket: 7
- Infrastructure: 7
- Dashboard: 5
- Promotions/Offers: 5
- Login/Sign up: 1

## What Jira recorded as the resolution

These are resolution-field names, not a description of the fix.

- Done: 167
- Duplicate: 7
- Not an issue: 4
- Deprioritised: 2
- Technical resolution: 2
- Canceled: 2
- Software failure: 1
- Resolved by workaround: 1

## Fixes written on the ticket

- Device-health alerts were closed as device health checks (SRV-111641).
- A self-checkout ticket records that promotions were not applying, and the store confirmed that (SRV-112024). The change that fixed it is not written.
- Receipts-not-printing tickets exist (SRV-111317, SRV-112798). The fix is not written on those tickets.

## Repeated issues

1. **16 tickets.** Esper- Network alert triggered for your device:MCM-UKN-AAA3M. Examples: [SRV-111641](https://mishipay.atlassian.net/browse/SRV-111641), [SRV-111642](https://mishipay.atlassian.net/browse/SRV-111642), [SRV-111439](https://mishipay.atlassian.net/browse/SRV-111439), [SRV-111455](https://mishipay.atlassian.net/browse/SRV-111455) (+12 more).
   Root cause field on one ticket in the group: device health check

2. **3 tickets.** DFW store 190. Examples: [SRV-111823](https://mishipay.atlassian.net/browse/SRV-111823), [SRV-111837](https://mishipay.atlassian.net/browse/SRV-111837), [SRV-111838](https://mishipay.atlassian.net/browse/SRV-111838).
   Root cause field on one ticket in the group: OS Crash, duplicate ticket

3. **2 tickets.** summary withheld (personal data risk). Examples: [SRV-111677](https://mishipay.atlassian.net/browse/SRV-111677), [SRV-111718](https://mishipay.atlassian.net/browse/SRV-111718).
   Root cause field on one ticket in the group: refund

4. **2 tickets.** summary withheld (personal data risk). Examples: [SRV-111926](https://mishipay.atlassian.net/browse/SRV-111926), [SRV-112362](https://mishipay.atlassian.net/browse/SRV-112362).
   Root cause field on one ticket in the group: refund request

5. **2 tickets.** Self check out. Examples: [SRV-112024](https://mishipay.atlassian.net/browse/SRV-112024), [SRV-111541](https://mishipay.atlassian.net/browse/SRV-111541).
   Root cause field on one ticket in the group: promotions are not being applied. The store also confirmed the same.

6. **2 tickets.** Receipts not printing in Phoenix. Examples: [SRV-111317](https://mishipay.atlassian.net/browse/SRV-111317), [SRV-111332](https://mishipay.atlassian.net/browse/SRV-111332).

7. **2 tickets.** summary withheld (personal data risk). Examples: [SRV-111356](https://mishipay.atlassian.net/browse/SRV-111356), [SRV-111369](https://mishipay.atlassian.net/browse/SRV-111369).

8. **2 tickets.** Mishi Pay- SFO ** no receipts printing. Examples: [SRV-112798](https://mishipay.atlassian.net/browse/SRV-112798), [SRV-112799](https://mishipay.atlassian.net/browse/SRV-112799).
   Root cause field on one ticket in the group: duplicate ticket : https://mishipay.atlassian.net/browse/SRV-112799#icft=SRV-112799

9. **2 tickets.** summary withheld (personal data risk). Examples: [SRV-112864](https://mishipay.atlassian.net/browse/SRV-112864), [SRV-113247](https://mishipay.atlassian.net/browse/SRV-113247).
   Root cause field on one ticket in the group: refund processed

Anything not tied to a comment, root-cause field, or resolution name above is **unconfirmed**.

## Comment pass, 9 Dec 2026 (Asia/Calcutta)

The live query returned **187** closed Stellar tickets. The table in the README still shows the earlier extract’s 186. **185** had at least one comment and **2** had none. On **11** tickets only the newest 10 comments were returned. Names, email addresses, phone numbers, and postal addresses from those comments are not copied here.

- **Refunds.** On 78 tickets a comment says the refund was initiated and the amount will be credited to the source account in the next 10 business days ([SRV-111404](https://mishipay.atlassian.net/browse/SRV-111404)). On [SRV-111569](https://mishipay.atlassian.net/browse/SRV-111569) a later comment says the refund has been processed.
- **Wrong shelf price.** [SRV-109075](https://mishipay.atlassian.net/browse/SRV-109075): the comment says the system cannot refund a wrong price. A later comment says the inventory price was 20.99 and the shelf ticket in the store was 17.99. The comments do not say a refund was issued.
- **Esper network alerts.** Comments on these alerts say the device is online. On [SRV-111455](https://mishipay.atlassian.net/browse/SRV-111455) and [SRV-111461](https://mishipay.atlassian.net/browse/SRV-111461) the comment calls it a false alarm and closes the ticket.
- **Kiosk restart.** [SRV-111823](https://mishipay.atlassian.net/browse/SRV-111823): the comment says to restart the kiosk with the reset button on the back, toward the top right, using a small pin. The ticket was then closed so later updates would stay on [SRV-111838](https://mishipay.atlassian.net/browse/SRV-111838). The comment does not say the restart fixed it.
- **Store flags.** [SRV-117922](https://mishipay.atlassian.net/browse/SRV-117922): the comment says every Stellar store was marked active false and demo true.
- **Poslog.** [SRV-110299](https://mishipay.atlassian.net/browse/SRV-110299): a comment says the error was raised internally, and the ticket was closed. The comments do not describe the change.
- **Airport staff discount file.** [SRV-110409](https://mishipay.atlassian.net/browse/SRV-110409): the promotion file upload failed and the alert was turned into a ticket. A later comment is an import log that says inventory imported successfully. It does not say the promotion file itself uploaded.

## Linked OCR and DEP, 9 Dec 2026 (Asia/Calcutta)

**45** closed tickets link to an OCR ticket and **2** link to a DEP ticket. Those linked tickets were read. Where a linked ticket has more than 10 comments, only the newest 10 were returned. A linked ticket being closed is not a fix.

[OCR-1528](https://mishipay.atlassian.net/browse/OCR-1528) ([SRV-111088](https://mishipay.atlassian.net/browse/SRV-111088), [SRV-111089](https://mishipay.atlassian.net/browse/SRV-111089)) says all Stellar stores were affected, on kiosk and scan-and-go. The `scanCodes.txt` files for 11 and 12 March had extra tabs, so the tab-separated file was read incorrectly, and inverted commas also needed to be removed. The comment says those two fixes were deployed to production and were working. A further check, not clearing the old inventory until the new file is confirmed, was left for a separate ticket.

The other linked OCR and DEP tickets do not state what changed, so those fixes are **unconfirmed**.
