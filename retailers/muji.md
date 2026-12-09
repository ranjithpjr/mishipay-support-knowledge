# MUJI

Jira organization: `MUJI`. Project SRV, status category Done.

Closed tickets in this extract: **299**. Created from 13 Oct 2020 to 09 Oct 2026 (Asia/Calcutta).

## Products and categories

Issue Category as stored. `not set` means the field was empty.

- Others: 58
- not set: 54
- Promotions/Offers: 53
- Payments: 43
- Kiosk: 37
- Scan/Basket: 32
- Login/Sign up: 7
- Dashboard: 5
- Infrastructure: 5
- POS Log: 4
- Cash Desk: 1

## What Jira recorded as the resolution

These are resolution-field names, not a description of the fix.

- Done: 212
- Not an issue: 20
- User Awareness Issue: 15
- Duplicate: 9
- Technical resolution: 8
- Resolved by workaround: 8
- Canceled: 8
- Cannot Reproduce: 6
- Insufficient information: 4
- Defect: 4
- Infrastructure issue: 3
- Software failure: 1
- Deprioritised: 1

## Fixes written on the ticket

- Receipt, discount, and missing-sales subjects repeat in small groups (SRV-116750, SRV-116547, SRV-121652). One receipt ticket's root-cause field says the shopper wanted more information, which was shared (SRV-109966). The comment on [SRV-121652](https://mishipay.atlassian.net/browse/SRV-121652) is below.

## What the comments say

Comment pass on 9 Dec 2026 (Asia/Calcutta). The query returned **300** closed tickets. The earlier extract listed 299. **287** had at least one comment. **13** had none. On **32** tickets Jira returned only the newest 10 comments, and the older comments were not read.

- **UK VAT number.** [SRV-116476](https://mishipay.atlassian.net/browse/SRV-116476): the comment says the VAT number is updated, and the ticket was closed.
- **Wrong VAT rate.** [SRV-110994](https://mishipay.atlassian.net/browse/SRV-110994): the comment says the rate was updated to 22% to fix the issue, and asks the store to test it. A confirmation is not in the comments that were read.
- **Bag price in item search.** [SRV-111084](https://mishipay.atlassian.net/browse/SRV-111084): the comment says a fix was deployed for the bag price mismatch in item search.
- **Reprint receipt time zone.** [SRV-111148](https://mishipay.atlassian.net/browse/SRV-111148): the comment says a new version was deployed for the time-zone issue on reprinted receipts.
- **Missing sales on GMD.** [SRV-121652](https://mishipay.atlassian.net/browse/SRV-121652): the comment says the issue was fixed. A code deployment on that machine had caused an error while generating the poslog file.
- **Dashboard.** [SRV-121894](https://mishipay.atlassian.net/browse/SRV-121894): an Azure maintenance task caused the reporting issue. The comment says it had no other impact.
- **Inventory import job.** [SRV-121925](https://mishipay.atlassian.net/browse/SRV-121925): the `muji-all-regions-inventory-service-import-prod` job failed with an unknown error. Rerunning it succeeded.
- **Carry bags not on the till.** [SRV-113700](https://mishipay.atlassian.net/browse/SRV-113700): the comment says an inventory update had failed and was fixed.
- **Price file.** [SRV-119513](https://mishipay.atlassian.net/browse/SRV-119513): the comment says prices were updated from the file for that day.
- **New promotion.** [SRV-121989](https://mishipay.atlassian.net/browse/SRV-121989): the coupon was created. The comments say it is 10% off the listed items, only when voucher code `SK10` is used, starting 7 April, with 30 April 2026 entered as a placeholder end date.
- **Socks mix-and-match, two barcodes.** [SRV-110213](https://mishipay.atlassian.net/browse/SRV-110213): the promotion did not apply because the item has two barcodes and only one was on the promotion. The comment says the way through it is to put both barcodes on the promotion in the file shared with MishiPay. A later comment says that cause, and that step, were sent by email. It does not say the file was then updated.
- **Socks promo amount.** [SRV-111654](https://mishipay.atlassian.net/browse/SRV-111654): the comment says the promo file prices the first two pairs at 3.95 and the third at 2.05, so three pairs total 9.95. It says this was resolved by email and a call.
- **Switzerland socks price.** [SRV-111575](https://mishipay.atlassian.net/browse/SRV-111575): the product file and the promo file did not match the price the store expected (6.50 each, 16.95 for three). The comment asks for a corrected promo file. A later comment says the latest product file then matched 6.50 times 3 = 16.95. Four older comments on this ticket were not in the search page.
- **Promotion import stopped.** [SRV-111178](https://mishipay.atlassian.net/browse/SRV-111178): the comment states the cause. A fixed-discount promotion’s evaluate priority is 10000 divided by the discount value. A file had a discount value of 0.05, so the priority became 200000. The promo service accepts a priority up to 65535, so the import failed and later promotions, including the T-shirt promotion, were not imported. The retailer replied that they would not change how they create promotions. Thirteen older comments were not in the search page. The cause is in the comments that were returned.
- **Promotions not on self-checkout.** [SRV-111243](https://mishipay.atlassian.net/browse/SRV-111243): the comment says the promotion issue was fixed. It does not say how.
- **Student discount.** [SRV-123604](https://mishipay.atlassian.net/browse/SRV-123604): support sent a QR code for the student discount. The store said the QR was working and that the kiosks seemed fine. [SRV-121641](https://mishipay.atlassian.net/browse/SRV-121641): the comment says the discount is working and that the code is case sensitive. The stated next step is to check that the code is all capitals. [SRV-120641](https://mishipay.atlassian.net/browse/SRV-120641): support asked the store to reprint the barcodes because the code was working on Scan & Go. A later comment says the issue is resolved and the ticket is closing. It does not say the reprint was the cause.
- **Discount barcodes still failing.** [SRV-122560](https://mishipay.atlassian.net/browse/SRV-122560): after a production deploy, the comment lists coupon codes and the store said the staff QR and the student discount QR worked. The store then said the discount barcodes still failed, including with an item in the basket. Support asked which code failed. The newest comments do not say those barcodes were fixed. Four older comments were not in the search page.
- **Item not scanning.** [SRV-111453](https://mishipay.atlassian.net/browse/SRV-111453): the comment says MUJI IT has to resolve it. Until then, the 9 June inventory file is the one used in MishiPay.
- **Carnaby kiosk.** [SRV-111831](https://mishipay.atlassian.net/browse/SRV-111831): the payment request was not reaching the terminal. The comment says the devices were restarted and the issue was resolved.
- **Kiosk rebooting.** [SRV-122394](https://mishipay.atlassian.net/browse/SRV-122394): the comment says the fix is to press and hold the restart button on the back of the tablet with a pin, like a SIM ejector. A second comment describes the audio buttons on the back, which the mounting brace blocks, as another way to restart from recovery. The store had already said a reset was tried. A later comment says transactions were visible on both kiosks, and the ticket was closed.
- **Kiosk replaced.** [SRV-111894](https://mishipay.atlassian.net/browse/SRV-111894): the kiosk was replaced and a test transaction worked.
- **Loose printer cable.** [SRV-111893](https://mishipay.atlassian.net/browse/SRV-111893): the printer cable was loose. After it was plugged back in, the printer worked.
- **Italy printer.** [SRV-111829](https://mishipay.atlassian.net/browse/SRV-111829): the comment says fiscalisation was enabled and the printer connectivity issues were fixed. The store said the kiosk was working and the ticket could be closed.
- **Printer steps, no confirmation.** [SRV-122330](https://mishipay.atlassian.net/browse/SRV-122330) and [SRV-123537](https://mishipay.atlassian.net/browse/SRV-123537): support asked the store to check the cable, power the printer off and on, press Feed, and reprint. [SRV-122330](https://mishipay.atlassian.net/browse/SRV-122330) also says that if that fails, reset the printer by switching it off and holding Feed while switching it on, then follow the slip. Both tickets were closed because there was no reply. That close is **unconfirmed**.
- **Called the store.** [SRV-114741](https://mishipay.atlassian.net/browse/SRV-114741) and [SRV-114990](https://mishipay.atlassian.net/browse/SRV-114990): the comment says the store was called and the issue was resolved on the call. The steps are not written.
- **Import script.** [SRV-823](https://mishipay.atlassian.net/browse/SRV-823): a comment says a script change was made and the job had been working for a few days, so the ticket was closed.
- **Dashboard user.** [SRV-734](https://mishipay.atlassian.net/browse/SRV-734): a dashboard user was created with access to all live MUJI stores. The comment says the password is set with Forgot Password on the dashboard. The account name and email are not copied here.
- **Paper bag in the basket.** [SRV-110435](https://mishipay.atlassian.net/browse/SRV-110435): the comment says the request was worked on, and linked issue DEP-3029 was closed. The setup steps are not in the SRV comments.
- **Receipt email.** Several tickets are a shopper asking for the receipt email again. Some comments say the receipt was re-sent. Some were closed when the shopper did not reply. Names, email addresses, and postal addresses from those threads are not copied here.

## Repeated issues

1. **5 tickets.** MUJI: Shopping Receipt. Examples: [SRV-116750](https://mishipay.atlassian.net/browse/SRV-116750), [SRV-116281](https://mishipay.atlassian.net/browse/SRV-116281), [SRV-108971](https://mishipay.atlassian.net/browse/SRV-108971), [SRV-276](https://mishipay.atlassian.net/browse/SRV-276) (+1 more).

2. **5 tickets.** Bug Report - WebApp. Examples: [SRV-272](https://mishipay.atlassian.net/browse/SRV-272), [SRV-931](https://mishipay.atlassian.net/browse/SRV-931), [SRV-994](https://mishipay.atlassian.net/browse/SRV-994), [SRV-1475](https://mishipay.atlassian.net/browse/SRV-1475) (+1 more).

3. **4 tickets.** Receipt 139668. Examples: [SRV-109966](https://mishipay.atlassian.net/browse/SRV-109966), [SRV-743](https://mishipay.atlassian.net/browse/SRV-743), [SRV-834](https://mishipay.atlassian.net/browse/SRV-834), [SRV-898](https://mishipay.atlassian.net/browse/SRV-898).
   Root cause field on one ticket in the group: The user wanted more information, which was shared. We would have a new ticket if more assistance is needed from our side.

4. **3 tickets.** 10% Discount Not Working. Examples: [SRV-116547](https://mishipay.atlassian.net/browse/SRV-116547), [SRV-116550](https://mishipay.atlassian.net/browse/SRV-116550), [SRV-116575](https://mishipay.atlassian.net/browse/SRV-116575).

5. **2 tickets.** Online order. Examples: [SRV-121023](https://mishipay.atlassian.net/browse/SRV-121023), [SRV-121025](https://mishipay.atlassian.net/browse/SRV-121025).

6. **2 tickets.** [UK] Missing Mishipay Sales on GMD - Fri06/02 & Sat07/02/2026. Examples: [SRV-121652](https://mishipay.atlassian.net/browse/SRV-121652), [SRV-121654](https://mishipay.atlassian.net/browse/SRV-121654).

7. **2 tickets.** [UK] Islington_Missing Mishipay Sales on GMD_Sun 15/02/2026. Examples: [SRV-121689](https://mishipay.atlassian.net/browse/SRV-121689), [SRV-121698](https://mishipay.atlassian.net/browse/SRV-121698).

8. **2 tickets.** [Urgent] UK VAT number update. Examples: [SRV-116476](https://mishipay.atlassian.net/browse/SRV-116476), [SRV-116477](https://mishipay.atlassian.net/browse/SRV-116477).

9. **2 tickets.** Price promotion issue on Both Retailpro and Mishipay. Examples: [SRV-116611](https://mishipay.atlassian.net/browse/SRV-116611), [SRV-116615](https://mishipay.atlassian.net/browse/SRV-116615).

10. **2 tickets.** self checkout receipt. Examples: [SRV-116280](https://mishipay.atlassian.net/browse/SRV-116280), [SRV-115469](https://mishipay.atlassian.net/browse/SRV-115469).

11. **2 tickets.** Refund. Examples: [SRV-297](https://mishipay.atlassian.net/browse/SRV-297), [SRV-947](https://mishipay.atlassian.net/browse/SRV-947).

12. **2 tickets.** summary withheld (personal data risk). Examples: [SRV-314](https://mishipay.atlassian.net/browse/SRV-314), [SRV-111069](https://mishipay.atlassian.net/browse/SRV-111069).

3 further repeated summaries are not listed.

Anything not tied to a comment, root-cause field, or resolution name above is **unconfirmed**.

## Linked OCR and DEP, 9 Dec 2026 (Asia/Calcutta)

**86** closed tickets link to an OCR ticket and **4** link to a DEP ticket. Those linked tickets were read. Where a linked ticket has more than 10 comments, only the newest 10 were returned. A linked ticket being closed is not a fix.

A linked comment states a fix on these tickets:

- [OCR-1189](https://mishipay.atlassian.net/browse/OCR-1189) ([SRV-109981](https://mishipay.atlassian.net/browse/SRV-109981)) says the issue has been fixed and the inventory has been moved back to the new services.
- [OCR-2577](https://mishipay.atlassian.net/browse/OCR-2577) ([SRV-116476](https://mishipay.atlassian.net/browse/SRV-116476)) says the change was deployed to production and does not describe it.

These are not completed production fixes:

- [OCR-1549](https://mishipay.atlassian.net/browse/OCR-1549) ([SRV-111178](https://mishipay.atlassian.net/browse/SRV-111178)) says a fixed-discount priority was computed by dividing the discount by 10,000, so a discount of 0.05 produced a priority the promo service rejected. The comment says the code was updated and still needed to be deployed to production.
- [OCR-403](https://mishipay.atlassian.net/browse/OCR-403) ([SRV-736](https://mishipay.atlassian.net/browse/SRV-736)) says the change was a single letter and that it was already on production, then asks for a test. A later comment still talks about pushing it to production. The thread does not record a completed test.
- [DEP-3029](https://mishipay.atlassian.net/browse/DEP-3029) ([SRV-110435](https://mishipay.atlassian.net/browse/SRV-110435)) restates the paper-bag request. Its comments do not state a fix.

The other linked OCR and DEP tickets do not state what changed, so those fixes are **unconfirmed**.
