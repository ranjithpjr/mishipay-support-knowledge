# MishiPay

Jira organization: `MishiPay`. Project SRV, status category Done.

This Jira organization is MishiPay itself. The tickets are internal, automated, or not tied to a retailer. Not a retailer record.

Closed tickets in this extract: **1369**. Created from 28 Oct 2020 to 04 Dec 2026 (Asia/Calcutta).

## Products and categories

Issue Category as stored. `not set` means the field was empty.

- Others: 960
- Infrastructure: 112
- Payments: 78
- Login/Sign up: 71
- not set: 39
- Kiosk: 34
- Scan/Basket: 29
- Promotions/Offers: 21
- Dashboard: 16
- mPos: 4
- Scan & Go: 4
- POS Log: 1

## What Jira recorded as the resolution

These are resolution-field names, not a description of the fix.

- Done: 591
- Not an issue: 351
- Canceled: 131
- Infrastructure issue: 75
- Duplicate: 59
- Won't Do: 36
- Technical resolution: 31
- Deprioritised: 29
- Insufficient information: 15
- Defect: 11
- Declined: 10
- User Awareness Issue: 10
- Resolved by workaround: 9
- Known Error: 5
- Software failure: 3
- Hardware failure: 2
- Cannot Reproduce: 1

## Fixes written on the ticket

- "Record Create Order Event Failed" repeats 88 times. One sampled ticket says the cause was latency on the payments side (SRV-115589). That cause was not confirmed on the rest of the group. The comment pass below re-checked the group.
- "You have new held messages" repeats 62 times. A root-cause field on one ticket in the group says promotional email (SRV-108805). That ticket has no comment. The comment pass is below.
- Slow database-query ticket SRV-111062 exists (item-scan API). The comment says it was an internal task followed up on an OCR, and the linked issue was closed. Not used as an automation source.

## What the comments say

Comment pass on 9 Dec 2026 (Asia/Calcutta). All **1,369** closed tickets were returned. **1,109** had at least one comment. **260** had none. On **14** tickets Jira returned only the newest 10 comments, and the older comments were not read.

- **Create-order alert.** 88 tickets. 69 have at least one comment. Only [SRV-115589](https://mishipay.atlassian.net/browse/SRV-115589) states a cause: latency on the payments side. The other comments in the group that were read are acknowledgements or status changes. They do not repeat that cause.
- **Held-message mail.** 62 tickets. 8 have a comment. None of those comments say the mail was a promotional email. [SRV-108805](https://mishipay.atlassian.net/browse/SRV-108805) has the root-cause field noted above and has no comment.
- **Payment-captured alert.** 22 tickets. 10 have a comment. [SRV-108860](https://mishipay.atlassian.net/browse/SRV-108860) says the failure was on the test environment during kiosk testing, and that the change to handle it was deployed. The other comments in the group do not say that.
- **Esper network alert.** [SRV-111442](https://mishipay.atlassian.net/browse/SRV-111442): the comment says it was a temporary device connectivity issue, the device was online, and the ticket was closed.
- **Apple Pay certificate.** [SRV-122055](https://mishipay.atlassian.net/browse/SRV-122055): the comment says the expiring certificate was a test certificate used for Blooming Wear, Virgin Megastore, and Emma Sleep, that it is not required, and that the ticket was closed.
- **Inventory pods restarting.** [SRV-110118](https://mishipay.atlassian.net/browse/SRV-110118): the comment says a data load was causing the inventory service to restart.
- **Web app after a production push.** [SRV-806](https://mishipay.atlassian.net/browse/SRV-806): the comment says the root cause was still under investigation and the failure had not happened again. It relates to network interfaces not being rebuilt correctly after a production push. The web app has a change that shows a fallback button if there is a network error when switching to the basket.
- **Same receipt twice.** [SRV-1462](https://mishipay.atlassian.net/browse/SRV-1462): the comment says the shopper got the same receipt email twice. There was one order and one payment.
- **iOS currency on the receipt.** [SRV-969](https://mishipay.atlassian.net/browse/SRV-969): the comment says two currencies on the receipt were fixed on iOS, the fix was in test, and it would go to the app store after QA sign-off. The comments that were read do not say QA signed off.
- **One-time FTC coupon applied to every basket.** [SRV-1507](https://mishipay.atlassian.net/browse/SRV-1507): a £7-off coupon with a minimum spend of £8, meant for one shopper at a Flying Tiger GB store, was applied to baskets automatically, including at store GB01037. The comment says the coupon was created from a document and that a test of the coupon itself had been confirmed as working. It does not say the automatic application was then removed.
- **Account deletion.** [SRV-633](https://mishipay.atlassian.net/browse/SRV-633): the comment says the shopper account was removed. The name is not copied here.
- **Refund change deployed.** [SRV-122084](https://mishipay.atlassian.net/browse/SRV-122084), filed on the MishiPay organization for a seventh heaven refund: the comment says the changes were deployed to production and asks for the store to verify. It does not say the store confirmed.
- **Stated as fixed, method not written.** [SRV-114287](https://mishipay.atlassian.net/browse/SRV-114287) (payments stopped at all Flying Tiger stores). [SRV-113896](https://mishipay.atlassian.net/browse/SRV-113896) (boarding-pass scan, fixed by the development team). [SRV-108885](https://mishipay.atlassian.net/browse/SRV-108885) (payments down, fixed by the web app and payments teams). [SRV-911](https://mishipay.atlassian.net/browse/SRV-911) (a reported vulnerability, fixed some time earlier). [SRV-1456](https://mishipay.atlassian.net/browse/SRV-1456) (dashboard notifications, fixed). [SRV-1000](https://mishipay.atlassian.net/browse/SRV-1000): a popup was fixed and the comment says to update the app.

## Repeated issues

1. **88 tickets.** Analytics Issue: Record Create Order Event Failed. Examples: [SRV-115589](https://mishipay.atlassian.net/browse/SRV-115589), [SRV-115598](https://mishipay.atlassian.net/browse/SRV-115598), [SRV-115674](https://mishipay.atlassian.net/browse/SRV-115674), [SRV-115976](https://mishipay.atlassian.net/browse/SRV-115976) (+84 more).
   Root cause field on one ticket in the group: issue fixed

2. **62 tickets.** You have new held messages. Examples: [SRV-108805](https://mishipay.atlassian.net/browse/SRV-108805), [SRV-108807](https://mishipay.atlassian.net/browse/SRV-108807), [SRV-108808](https://mishipay.atlassian.net/browse/SRV-108808), [SRV-108809](https://mishipay.atlassian.net/browse/SRV-108809) (+58 more).
   Root cause field on one ticket in the group: Promotional email

3. **26 tickets.** Bug Report - WebApp. Examples: [SRV-121634](https://mishipay.atlassian.net/browse/SRV-121634), [SRV-116751](https://mishipay.atlassian.net/browse/SRV-116751), [SRV-108810](https://mishipay.atlassian.net/browse/SRV-108810), [SRV-108957](https://mishipay.atlassian.net/browse/SRV-108957) (+22 more).
   Root cause field on one ticket in the group: The Customer needed a VAT invoice, which is provided by the Merchant, hence requested the customer to reach out to the store

4. **22 tickets.** Analytics Issue: Payment Captured Event Failed. Examples: [SRV-108860](https://mishipay.atlassian.net/browse/SRV-108860), [SRV-108861](https://mishipay.atlassian.net/browse/SRV-108861), [SRV-108862](https://mishipay.atlassian.net/browse/SRV-108862), [SRV-108863](https://mishipay.atlassian.net/browse/SRV-108863) (+18 more).
   Root cause field on one ticket in the group: It was a development activity on the Dev environment which was a small script error which was fixed immediately

5. **12 tickets.** summary withheld (personal data risk). Examples: [SRV-118005](https://mishipay.atlassian.net/browse/SRV-118005), [SRV-119769](https://mishipay.atlassian.net/browse/SRV-119769), [SRV-119993](https://mishipay.atlassian.net/browse/SRV-119993), [SRV-119282](https://mishipay.atlassian.net/browse/SRV-119282) (+8 more).

6. **12 tickets.** summary withheld (personal data risk). Examples: [SRV-116926](https://mishipay.atlassian.net/browse/SRV-116926), [SRV-116937](https://mishipay.atlassian.net/browse/SRV-116937), [SRV-116940](https://mishipay.atlassian.net/browse/SRV-116940), [SRV-116943](https://mishipay.atlassian.net/browse/SRV-116943) (+8 more).

7. **11 tickets.** Esper- Network alert triggered for your device:MCM-UKN-AAA3M. Examples: [SRV-111624](https://mishipay.atlassian.net/browse/SRV-111624), [SRV-111626](https://mishipay.atlassian.net/browse/SRV-111626), [SRV-111630](https://mishipay.atlassian.net/browse/SRV-111630), [SRV-111631](https://mishipay.atlassian.net/browse/SRV-111631) (+7 more).
   Root cause field on one ticket in the group: Device health check alert.

8. **10 tickets.** Action Needed: Apple Pay Payment Processing Certificate Expires in 30 Days. Examples: [SRV-119978](https://mishipay.atlassian.net/browse/SRV-119978), [SRV-119254](https://mishipay.atlassian.net/browse/SRV-119254), [SRV-122055](https://mishipay.atlassian.net/browse/SRV-122055), [SRV-122946](https://mishipay.atlassian.net/browse/SRV-122946) (+6 more).
   Root cause field on one ticket in the group: .

9. **8 tickets.** summary withheld (personal data risk). Examples: [SRV-117860](https://mishipay.atlassian.net/browse/SRV-117860), [SRV-117582](https://mishipay.atlassian.net/browse/SRV-117582), [SRV-117590](https://mishipay.atlassian.net/browse/SRV-117590), [SRV-117593](https://mishipay.atlassian.net/browse/SRV-117593) (+4 more).

10. **8 tickets.** Suspected fraudulent payment on your Stripe account. Examples: [SRV-117054](https://mishipay.atlassian.net/browse/SRV-117054), [SRV-117141](https://mishipay.atlassian.net/browse/SRV-117141), [SRV-117239](https://mishipay.atlassian.net/browse/SRV-117239), [SRV-117411](https://mishipay.atlassian.net/browse/SRV-117411) (+4 more).

11. **8 tickets.** summary withheld (personal data risk). Examples: [SRV-111111](https://mishipay.atlassian.net/browse/SRV-111111), [SRV-111180](https://mishipay.atlassian.net/browse/SRV-111180), [SRV-111186](https://mishipay.atlassian.net/browse/SRV-111186), [SRV-111198](https://mishipay.atlassian.net/browse/SRV-111198) (+4 more).

12. **8 tickets.** [P2] [Triggered on {pod_name:inventory-6fbcc866c8-f2jsj}] [kubernetes] Inventory Kubernetes Pods Restarting. Examples: [SRV-110118](https://mishipay.atlassian.net/browse/SRV-110118), [SRV-110127](https://mishipay.atlassian.net/browse/SRV-110127), [SRV-110133](https://mishipay.atlassian.net/browse/SRV-110133), [SRV-110139](https://mishipay.atlassian.net/browse/SRV-110139) (+4 more).

98 further repeated summaries are not listed.

Anything not tied to a comment, root-cause field, or resolution name above is **unconfirmed**.

## Linked OCR and DEP, 9 Dec 2026 (Asia/Calcutta)

**245** closed tickets link to an OCR ticket and **11** link to a DEP ticket. One of the OCR links is [SRV-121647](https://mishipay.atlassian.net/browse/SRV-121647), which is filed under both MishiPay and seventh heaven. Those linked tickets were read. Where a linked ticket has more than 10 comments, only the newest 10 were returned. A linked ticket being closed is not a fix.

A linked comment states a fix on these tickets:

- [OCR-1159](https://mishipay.atlassian.net/browse/OCR-1159) ([SRV-109944](https://mishipay.atlassian.net/browse/SRV-109944)) says the error was `card_type` not being sent by Checkout.com, and that this was fixed and deployed. The comment does not describe the code change.
- [OCR-1248](https://mishipay.atlassian.net/browse/OCR-1248) ([SRV-110143](https://mishipay.atlassian.net/browse/SRV-110143)) describes a `total_vat` KeyError while showing a kiosk receipt, and a later comment says the change was deployed to production. The comment does not describe the change.
- [OCR-1690](https://mishipay.atlassian.net/browse/OCR-1690) ([SRV-111610](https://mishipay.atlassian.net/browse/SRV-111610)), [OCR-1705](https://mishipay.atlassian.net/browse/OCR-1705) ([SRV-111651](https://mishipay.atlassian.net/browse/SRV-111651)), [OCR-1706](https://mishipay.atlassian.net/browse/OCR-1706) ([SRV-111652](https://mishipay.atlassian.net/browse/SRV-111652)), and [OCR-2507](https://mishipay.atlassian.net/browse/OCR-2507) say the change was deployed to production and do not describe it. OCR-2507 is linked from 17 tickets, including [SRV-115996](https://mishipay.atlassian.net/browse/SRV-115996).

The other linked OCR and DEP tickets do not state what changed, so those fixes are **unconfirmed**.
