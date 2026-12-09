# Grandiose

Jira organization: `Grandiose`. Project SRV, status category Done.

Closed tickets in this extract: **627**. Created from 28 Jun 2024 to 23 Jul 2026 (Asia/Calcutta).

## Products and categories

Issue Category as stored. `not set` means the field was empty.

- Others: 201
- POS Log: 193
- Dashboard: 130
- Kiosk: 45
- Payments: 43
- Scan/Basket: 6
- Promotions/Offers: 3
- Infrastructure: 3
- Login/Sign up: 2
- not set: 1

## What Jira recorded as the resolution

These are resolution-field names, not a description of the fix.

- Done: 472
- Duplicate: 70
- Not an issue: 30
- Insufficient information: 19
- Declined: 15
- Technical resolution: 8
- Canceled: 7
- Won't Do: 2
- Resolved by workaround: 2
- Infrastructure issue: 1
- User Awareness Issue: 1

## Fixes written on the ticket

- Self-checkout sales not in NAV: the dashboard total matched the card settlement. The comment says retailer IT still had to post it into NAV (SRV-118114). A later comment on that ticket says the issue has been resolved and the ticket was closed. It does not say what NAV showed after that. A related mismatch was only marked as being looked into (SRV-117947).
- SQL transaction-log ticket SRV-121948 exists. The comment says the failed orders were reshipped. It is not an automation source.

## What the comments say

Comment pass on 9 Dec 2026 (Asia/Calcutta). The query returned **587** closed tickets. The earlier extract listed 627. **562** of the 587 had at least one comment. **25** had none. On **24** tickets Jira returned only the newest 10 comments, and the older comments were not read.

- **Sales not in NAV, or a settlement mismatch.** Comments on these tickets ask for the Z-report and the Network International (NI) sales report. On 17 tickets a comment says the posted total matches the card settlement or the Z-report. On 55 tickets a comment says an order, or the orders, were posted to the retailer system.
  - [SRV-118114](https://mishipay.atlassian.net/browse/SRV-118114): the dashboard total of AED 1111.79 matched the card settlement. The comment says Grandiose IT still had to process it into NAV. A later comment closes the ticket as resolved and does not describe the NAV result.
  - [SRV-118129](https://mishipay.atlassian.net/browse/SRV-118129): an order of AED 6.71 had not been posted. A later comment says the order has been posted.
  - [SRV-117948](https://mishipay.atlassian.net/browse/SRV-117948): orders valued at AED 1846.87 were posted, and that total matches the card settlement.
  - [SRV-118920](https://mishipay.atlassian.net/browse/SRV-118920): order 148348 was already posted. Posted sales for 14 April were AED 6,428.67, matching the Z-report.
  - [SRV-119694](https://mishipay.atlassian.net/browse/SRV-119694): NAV sales matched the shared Z-report. Three NI transactions from the previous day explained the extra amount on the NI report.
  - [SRV-122663](https://mishipay.atlassian.net/browse/SRV-122663): the comment says the transaction has already been shipped (transaction 135622) and asks the store to check that the POS log still has the payment details. It also says reconciliation tickets should come from the retailer IT desk.
- **Decimal amounts.** [SRV-117073](https://mishipay.atlassian.net/browse/SRV-117073): a new build was deployed across six stores to fix decimal-amount discrepancies. The comment says that after the NI PED machines are replaced, the new build would be deployed to the remaining stores. A later comment says the new application was deployed and that the “phils” difference was not reported again.
- **Double charge.** [SRV-119712](https://mishipay.atlassian.net/browse/SRV-119712): one order was charged twice. The comment says to check with the retailer’s team whether the shopper collected both orders and, if not, to initiate a refund. The comments that were read do not say the refund was done.
- **No MishiPay action.** [SRV-116770](https://mishipay.atlassian.net/browse/SRV-116770): the comment says no action was needed from MishiPay. It was an internal retailer email.

## Repeated issues

1. **19 tickets.** Self check out sales mismatch 01.27.2025. Examples: [SRV-117947](https://mishipay.atlassian.net/browse/SRV-117947), [SRV-117948](https://mishipay.atlassian.net/browse/SRV-117948), [SRV-117949](https://mishipay.atlassian.net/browse/SRV-117949), [SRV-117178](https://mishipay.atlassian.net/browse/SRV-117178) (+15 more).

2. **17 tickets.** SELF CHECKOUT Report APRIL 2.2025. Examples: [SRV-118788](https://mishipay.atlassian.net/browse/SRV-118788), [SRV-118806](https://mishipay.atlassian.net/browse/SRV-118806), [SRV-118813](https://mishipay.atlassian.net/browse/SRV-118813), [SRV-118814](https://mishipay.atlassian.net/browse/SRV-118814) (+13 more).

3. **17 tickets.** Mishipay Self-checkout concerns - rollout from Sunday 13/Oct. Examples: [SRV-117127](https://mishipay.atlassian.net/browse/SRV-117127), [SRV-117130](https://mishipay.atlassian.net/browse/SRV-117130), [SRV-117132](https://mishipay.atlassian.net/browse/SRV-117132), [SRV-117137](https://mishipay.atlassian.net/browse/SRV-117137) (+13 more).

4. **14 tickets.** Self check out sales mismatch June 29,2025. Examples: [SRV-119577](https://mishipay.atlassian.net/browse/SRV-119577), [SRV-119591](https://mishipay.atlassian.net/browse/SRV-119591), [SRV-119592](https://mishipay.atlassian.net/browse/SRV-119592), [SRV-119542](https://mishipay.atlassian.net/browse/SRV-119542) (+10 more).

5. **13 tickets.** SELF CHECKOUT SALES NOT CAPTURED IN NAV 01 MARCH 2025. Examples: [SRV-118114](https://mishipay.atlassian.net/browse/SRV-118114), [SRV-118129](https://mishipay.atlassian.net/browse/SRV-118129), [SRV-118130](https://mishipay.atlassian.net/browse/SRV-118130), [SRV-118156](https://mishipay.atlassian.net/browse/SRV-118156) (+9 more).

6. **12 tickets.** Mishipay Self-checkout concerns. Examples: [SRV-117046](https://mishipay.atlassian.net/browse/SRV-117046), [SRV-117048](https://mishipay.atlassian.net/browse/SRV-117048), [SRV-117049](https://mishipay.atlassian.net/browse/SRV-117049), [SRV-117050](https://mishipay.atlassian.net/browse/SRV-117050) (+8 more).

7. **9 tickets.** SCO | DBVHS | July 11 | 80628. Examples: [SRV-119694](https://mishipay.atlassian.net/browse/SRV-119694), [SRV-119709](https://mishipay.atlassian.net/browse/SRV-119709), [SRV-119712](https://mishipay.atlassian.net/browse/SRV-119712), [SRV-119734](https://mishipay.atlassian.net/browse/SRV-119734) (+5 more).

8. **8 tickets.** SALF CHECKOUT SALES NOT CAPUTURED IN NAV 06 FEB 2025. Examples: [SRV-118019](https://mishipay.atlassian.net/browse/SRV-118019), [SRV-118021](https://mishipay.atlassian.net/browse/SRV-118021), [SRV-118022](https://mishipay.atlassian.net/browse/SRV-118022), [SRV-118023](https://mishipay.atlassian.net/browse/SRV-118023) (+4 more).

9. **8 tickets.** CASHIER & CREDIT CARD RECONCILIATION REPORT -SHAFAR BRANCH. Examples: [SRV-119972](https://mishipay.atlassian.net/browse/SRV-119972), [SRV-119218](https://mishipay.atlassian.net/browse/SRV-119218), [SRV-118245](https://mishipay.atlassian.net/browse/SRV-118245), [SRV-121835](https://mishipay.atlassian.net/browse/SRV-121835) (+4 more).

10. **8 tickets.** RE: SELF CHECKOUT Report APRIL 30.2025. Examples: [SRV-119039](https://mishipay.atlassian.net/browse/SRV-119039), [SRV-118905](https://mishipay.atlassian.net/browse/SRV-118905), [SRV-118907](https://mishipay.atlassian.net/browse/SRV-118907), [SRV-118914](https://mishipay.atlassian.net/browse/SRV-118914) (+4 more).

11. **8 tickets.** NI terminal issue at Grandiose Victory Heights Store. Examples: [SRV-116770](https://mishipay.atlassian.net/browse/SRV-116770), [SRV-116771](https://mishipay.atlassian.net/browse/SRV-116771), [SRV-116772](https://mishipay.atlassian.net/browse/SRV-116772), [SRV-116785](https://mishipay.atlassian.net/browse/SRV-116785) (+4 more).

12. **7 tickets.** SELF CHECKOUT Report JUNE 28,2025. Examples: [SRV-119547](https://mishipay.atlassian.net/browse/SRV-119547), [SRV-119296](https://mishipay.atlassian.net/browse/SRV-119296), [SRV-119306](https://mishipay.atlassian.net/browse/SRV-119306), [SRV-119308](https://mishipay.atlassian.net/browse/SRV-119308) (+3 more).

86 further repeated summaries are not listed.

Anything not tied to a comment, root-cause field, or resolution name above is **unconfirmed**.

## Linked OCR and DEP, 9 Dec 2026 (Asia/Calcutta)

**107** closed tickets link to an OCR ticket and **2** link to a DEP ticket. Those linked tickets were read. Where a linked ticket has more than 10 comments, only the newest 10 were returned. A linked ticket being closed is not a fix.

The linked comments do not state what changed, so the fix is **unconfirmed**.
