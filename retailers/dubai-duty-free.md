# DubaiDutyFree

Jira organization: `DubaiDutyFree`. Project SRV, status category Done.

Closed tickets in this extract: **346**. Created from 04 Dec 2023 to 26 Oct 2026 (Asia/Calcutta).

## Products and categories

Issue Category as stored. `not set` means the field was empty.

- Others: 179
- Infrastructure: 54
- Payments: 27
- Promotions/Offers: 26
- Kiosk: 21
- Dashboard: 19
- POS Log: 7
- mPos: 6
- Scan/Basket: 6
- Scan & Go: 1

## What Jira recorded as the resolution

These are resolution-field names, not a description of the fix.

- Done: 221
- Software failure: 42
- Not an issue: 33
- Duplicate: 29
- Canceled: 6
- Hardware failure: 5
- Technical resolution: 4
- Won't Do: 2
- Resolved by workaround: 1
- Insufficient information: 1
- Infrastructure issue: 1
- Deprioritised: 1

## Fixes written on the ticket

- Kiosk printer-failure alert SRV-122903 has only an acknowledgement. No fix is written.
- Prod file-processing error repeats (example SRV-115239). No comment was stored on that example, so the fix is unconfirmed.

## What the comments say

Comment pass on 9 Dec 2026 (Asia/Calcutta). All **346** closed tickets were returned. **269** had at least one comment. **77** had none. On **3** tickets Jira returned only the newest 10 comments, and the older comments were not read.

- **Prod file-processing errors.** 64 tickets. 62 have no comments. [SRV-115272](https://mishipay.atlassian.net/browse/SRV-115272) and [SRV-115273](https://mishipay.atlassian.net/browse/SRV-115273) each have one comment, and that comment is images only. No comment in this group states a cause or a fix.
- **Kiosk printer-failure alerts.** The text comments are an acknowledgement that the ticket was received. No fix is written. Some tickets in the group, including [SRV-122907](https://mishipay.atlassian.net/browse/SRV-122907), have no comment.
- **Reposted transactions.** [SRV-115672](https://mishipay.atlassian.net/browse/SRV-115672): the order was reposted as file `1931-003330-20240415172920.json`. The comment asks whether that is good. No confirmation is in the thread. [SRV-114933](https://mishipay.atlassian.net/browse/SRV-114933): the transactions were reposted and are in the processed folder. The summary on that ticket is a JSON parse error from a wrong subclass code.
- **SFTP.** [SRV-114458](https://mishipay.atlassian.net/browse/SRV-114458): the comment says the SFTP service was restarted and should be working. [SRV-114588](https://mishipay.atlassian.net/browse/SRV-114588): a comment says the SFTP connection was restored, and the ticket was closed. A later comment on the same ticket asks again to check an SFTP connection error on transaction import. The thread has no reply after that.
- **Posting loop.** [SRV-114395](https://mishipay.atlassian.net/browse/SRV-114395): the comment says posting to BO and Sim is working again. When the screen is switched back to STATUS it only shows that the loop restarted, and START LOOP has to be clicked again to post transactions.
- **Stated as fixed, method not written.** [SRV-115224](https://mishipay.atlassian.net/browse/SRV-115224) (same item, different promotion on SCO and the regular POS). [SRV-117385](https://mishipay.atlassian.net/browse/SRV-117385) (wrong PLU and price). [SRV-117609](https://mishipay.atlassian.net/browse/SRV-117609) (mPOS price, fixed the same day). [SRV-117761](https://mishipay.atlassian.net/browse/SRV-117761) (mPOS payment). [SRV-119780](https://mishipay.atlassian.net/browse/SRV-119780) (“I have fixed the report”). [SRV-122662](https://mishipay.atlassian.net/browse/SRV-122662) (settlement dashboard has been fixed).
- **Retailer IT.** [SRV-117852](https://mishipay.atlassian.net/browse/SRV-117852): the comment says the SCO payment issue was resolved by the retailer’s IT reps.
- **Dashboard access.** [SRV-119887](https://mishipay.atlassian.net/browse/SRV-119887): access was updated for store 1559 and a user was created. The email address is not copied here.
- **Promotion turned off.** [SRV-122602](https://mishipay.atlassian.net/browse/SRV-122602): the “Buy 2 Get 1 Free” promotion was disabled while the cause was investigated. The comment says the root cause was still being looked for.
- **Amex discount.** [SRV-115430](https://mishipay.atlassian.net/browse/SRV-115430): the comment says code changes are needed to undo the Amex discount when the payment method changes from Amex to another method. It does not say those changes were made.
- **Assumed close.** [SRV-123689](https://mishipay.atlassian.net/browse/SRV-123689): the comment says there was no reply, so the ticket is being closed on the assumption that the payment failure is fixed. That assumption is **unconfirmed**.

## Repeated issues

1. **64 tickets.** DUBAI_DUTY_FREE | Error occurred while processing files on prod environment.. Examples: [SRV-115239](https://mishipay.atlassian.net/browse/SRV-115239), [SRV-115240](https://mishipay.atlassian.net/browse/SRV-115240), [SRV-115241](https://mishipay.atlassian.net/browse/SRV-115241), [SRV-115242](https://mishipay.atlassian.net/browse/SRV-115242) (+60 more).

2. **13 tickets.** Re activate Sims for DDF new devices. Examples: [SRV-115788](https://mishipay.atlassian.net/browse/SRV-115788), [SRV-115789](https://mishipay.atlassian.net/browse/SRV-115789), [SRV-115791](https://mishipay.atlassian.net/browse/SRV-115791), [SRV-115792](https://mishipay.atlassian.net/browse/SRV-115792) (+9 more).

3. **12 tickets.** summary withheld (personal data risk). Examples: [SRV-122903](https://mishipay.atlassian.net/browse/SRV-122903), [SRV-122904](https://mishipay.atlassian.net/browse/SRV-122904), [SRV-122905](https://mishipay.atlassian.net/browse/SRV-122905), [SRV-122907](https://mishipay.atlassian.net/browse/SRV-122907) (+8 more).

4. **8 tickets.** SCO Not tallied (EOD Reading vs Settlement Report, Logical Date 03-Apr-2024 for SCO-1931). Examples: [SRV-115671](https://mishipay.atlassian.net/browse/SRV-115671), [SRV-115672](https://mishipay.atlassian.net/browse/SRV-115672), [SRV-115676](https://mishipay.atlassian.net/browse/SRV-115676), [SRV-115695](https://mishipay.atlassian.net/browse/SRV-115695) (+4 more).

5. **7 tickets.** SCO Sales Collection Discrepancy between BI and Mishipay - Feb 18, 2024.. Examples: [SRV-115155](https://mishipay.atlassian.net/browse/SRV-115155), [SRV-115157](https://mishipay.atlassian.net/browse/SRV-115157), [SRV-115165](https://mishipay.atlassian.net/browse/SRV-115165), [SRV-115171](https://mishipay.atlassian.net/browse/SRV-115171) (+3 more).
   Root cause field on one ticket in the group: https://mishipay.atlassian.net/browse/SRV-115155#icft=SRV-115155

6. **6 tickets.** MPOS payment issue. Examples: [SRV-117941](https://mishipay.atlassian.net/browse/SRV-117941), [SRV-117633](https://mishipay.atlassian.net/browse/SRV-117633), [SRV-117634](https://mishipay.atlassian.net/browse/SRV-117634), [SRV-117635](https://mishipay.atlassian.net/browse/SRV-117635) (+2 more).

7. **6 tickets.** SCO Excess Payment Report (Urgent Requirement). Examples: [SRV-116089](https://mishipay.atlassian.net/browse/SRV-116089), [SRV-116130](https://mishipay.atlassian.net/browse/SRV-116130), [SRV-116131](https://mishipay.atlassian.net/browse/SRV-116131), [SRV-116139](https://mishipay.atlassian.net/browse/SRV-116139) (+2 more).

8. **5 tickets.** Error in Parsing JSON Transaction due to Wrong Subclass Code. Examples: [SRV-114933](https://mishipay.atlassian.net/browse/SRV-114933), [SRV-114943](https://mishipay.atlassian.net/browse/SRV-114943), [SRV-114958](https://mishipay.atlassian.net/browse/SRV-114958), [SRV-114959](https://mishipay.atlassian.net/browse/SRV-114959) (+1 more).

9. **5 tickets.** MP Dashboard Revenue report error. Examples: [SRV-117682](https://mishipay.atlassian.net/browse/SRV-117682), [SRV-117684](https://mishipay.atlassian.net/browse/SRV-117684), [SRV-117691](https://mishipay.atlassian.net/browse/SRV-117691), [SRV-117694](https://mishipay.atlassian.net/browse/SRV-117694) (+1 more).

10. **4 tickets.** DDF - MISHIPAY SOFT POS - ADD MID - KEY MERCHANT. Examples: [SRV-119259](https://mishipay.atlassian.net/browse/SRV-119259), [SRV-119260](https://mishipay.atlassian.net/browse/SRV-119260), [SRV-119261](https://mishipay.atlassian.net/browse/SRV-119261), [SRV-119262](https://mishipay.atlassian.net/browse/SRV-119262).

11. **4 tickets.** SCO Delta Changes as of 20-Feb-2024 not yet Processed. Examples: [SRV-115166](https://mishipay.atlassian.net/browse/SRV-115166), [SRV-115167](https://mishipay.atlassian.net/browse/SRV-115167), [SRV-115168](https://mishipay.atlassian.net/browse/SRV-115168), [SRV-115170](https://mishipay.atlassian.net/browse/SRV-115170).

12. **4 tickets.** SCO Seq No 6632: Wrong Discount Applied for UnionPay. Examples: [SRV-115350](https://mishipay.atlassian.net/browse/SRV-115350), [SRV-115430](https://mishipay.atlassian.net/browse/SRV-115430), [SRV-115432](https://mishipay.atlassian.net/browse/SRV-115432), [SRV-115464](https://mishipay.atlassian.net/browse/SRV-115464).

33 further repeated summaries are not listed.

Anything not tied to a comment, root-cause field, or resolution name above is **unconfirmed**.

## Linked OCR and DEP, 9 Dec 2026 (Asia/Calcutta)

**47** closed tickets link to an OCR ticket and **10** link to a DEP ticket. Those linked tickets were read. Where a linked ticket has more than 10 comments, only the newest 10 were returned. A linked ticket being closed is not a fix.

[OCR-3825](https://mishipay.atlassian.net/browse/OCR-3825) ([SRV-122662](https://mishipay.atlassian.net/browse/SRV-122662)) says payment extra data was not updated, so the poslog was not shipped and the settlement dashboard was affected. The comment says the order was updated and the settlement report was fixed. It does not describe the update.

The other linked OCR and DEP tickets do not state what changed, so those fixes are **unconfirmed**.
