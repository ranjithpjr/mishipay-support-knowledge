# MishiPay product knowledge

Read from Confluence on 9 Dec 2026 (Asia/Calcutta). Nothing here was written back to Confluence or Jira. Anything not stated on a page below is marked **to validate**. No customer data, credentials, or connection details are included.

There is no Confluence page that is a company or product catalogue. The picture below is assembled from the architecture overview, product requirements, and one dashboard note. Draft press-release text inside a PRD is not treated as a confirmed company description.

## What MishiPay is

MishiPay makes in-store checkout software for retailers. Shoppers can check themselves out on a phone or a store kiosk. Staff can check shoppers out on a manned cash desk or a handheld mPOS. Retailers and MishiPay staff use a web dashboard to manage stores.

That split is what [MishiPay Infra and Architecture](https://mishipay.atlassian.net/wiki/spaces/MSA/pages/4193648642/MishiPay+Infra+and+Architecture) (Mishipay System Architecture, last updated 20 Aug 2025, 9:37 pm IST) lists as the client-facing applications. The same page describes the platform under them:

- A Python and Django monolith is the core backend. The page names `app.mishipay.com` as the main API entry, reached through Cloudflare and Azure, then Kubernetes.
- Private microservices named on that page: Tax, Loyalty, Payment, Promotion, Inventory, and a Basket Order proof of concept.
- A separate Devices service holds store device configuration (scanner, printer, payment terminal).
- Other named surfaces: the Scan & Go web app, the dashboard, scheduled retailer import and export jobs, the public website, and a payment gateway for provider webhooks.

**To validate.** A draft press release inside [PRD - Cash Desk New 2.0](https://mishipay.atlassian.net/wiki/spaces/PROD/pages/3359637505/PRD+-+Cash+Desk+New+2.0) (18 Mar 2023) calls MishiPay "the leading mobile self-checkout platform." That sentence is marketing copy in a draft PRD, not a company overview page.

## Products in use

These are the applications the August 2025 architecture page lists as live surfaces, with what each PRD says they are for. PRDs are older than the architecture page. Hardware and retailer rollout claims inside them are **to validate** against current operations.

### Web app

A mobile-first web application for shoppers. The architecture page also says `webapp.mishipay.com` is the entry point for Scan & Go customers and is an AngularJS app. **To validate** whether "WebApp" and "Scan & Go web" are one product or two.

Source: [MishiPay Infra and Architecture](https://mishipay.atlassian.net/wiki/spaces/MSA/pages/4193648642/MishiPay+Infra+and+Architecture).

### Scan & Go

Mobile self-checkout for shoppers, on Android and iOS. The shopper scans items on their phone and pays in the app. The cash-desk PRD treats Scan & Go as an existing channel next to the kiosk and the cash desk.

No general Scan & Go product page was found. The only PRD whose title is Scan & Go is a retailer draft, [Funky Buddha PRD [Scan & Go]](https://mishipay.atlassian.net/wiki/spaces/PROD/pages/3307143169/Funky+Buddha+PRD+Scan+Go) (24 Nov 2022). [Mishipay Features](https://mishipay.atlassian.net/wiki/spaces/DEV/pages/2741338127/Mishipay+Features) (2 Nov 2022, dev space) is an engineering map of shopper-app behaviour (basket, loyalty, age checks, exit QR, offline scan), not a product overview.

### Kiosk

A tablet self-checkout in the store, for shoppers who will not or cannot use the phone app. [PRD - KIOSK](https://mishipay.atlassian.net/wiki/spaces/PROD/pages/3122593802/PRD+-+KIOSK) (draft, last updated 8 Feb 2022) calls it MishiKiosk. The shopper scans or looks up items, pays on a terminal or by moving the basket to their phone, and can take a digital or printed receipt. Staff sign in for voids, age checks, price override, and locking the lane. The PRD's own users are shopper, staff, and support.

That PRD also uses "SCO" for the self-checkout lane. A later proposal lists SCO and kiosk as separate modules. **To validate** whether SCO is another name for the kiosk or a separate product.

The architecture page lists "Kiosk & PS_20" as deployed in stores and does not define PS_20. **To validate.**

The kiosk PRD's hardware list (Zebra tablet, named printers, a Stripe terminal) is from 2022. Later pages describe other terminals and an offline kiosk. **To validate** before treating that hardware list as current.

### Cash desk

A staffed till, so a shopper can pay with cash or card without using self-checkout. [PRD - Cash Desk New 2.0](https://mishipay.atlassian.net/wiki/spaces/PROD/pages/3359637505/PRD+-+Cash+Desk+New+2.0) (draft, 18 Mar 2023) was written for Flying Tiger. Staff unlock the till, open a shift, scan items, take cash or card, and cash up. It is described as the same platform as Scan & Go and the kiosk. An older cash-desk PRD in the same space is marked do not use.

The draft press release says the product was deployed across 56 London stores. **To validate.** That figure was not checked against another page.

The February 2025 Odoo one-pager says "cash register" where this PRD says "cash desk." **To validate** that those names are the same product.

### mPOS

A handheld Android terminal for store staff. Staff carry it and check shoppers out on the shop floor, including busy periods, pop-up stores, and outdoor markets. [PRD - mPOS](https://mishipay.atlassian.net/wiki/spaces/MPOS/pages/3383099393/PRD+-+mPOS) (status REVIEW, last updated 16 May 2023) describes an Android device with an integrated payment terminal and printer, reusing kiosk flows in portrait. Devices named there: Elo m50 and m60, Verifone T650, and Geidea. Users are retail staff (normal and admin mode) and the shopper, who deals with the staff member rather than a self-service screen.

### Dashboard

The management tool for MishiPay staff and retailer staff. The architecture page says the web dashboard is a React app. A November 2026 note, [Dashboard menu visibility: permissions, store type, and features](https://mishipay.atlassian.net/wiki/spaces/~7120208a4488655aa54b50b9fde78f1a9991c4/pages/5000232961/Dashboard+menu+visibility+permissions+store+type+and+features) (personal space, 27 Nov 2026), shows the web dashboard exposing orders and operations for Scan & Go, Kiosk, mPOS, and CashDesk, plus Click & Collect, promotions, settlements, staff, and shifts. That page explains when a menu is shown. It is an engineering note, not a product overview.

**To validate.** Click & Collect appears there as a dashboard menu. No product page was found that defines it as its own product.

## Proposed products

These are one-pager PRDs in the Product space, all version 1, dated 19 Feb 2025. Each is written as a proposal (problem, proposed solution, next steps). None was confirmed as shipped.

| Proposal | Who it is for | What the page says it does | Source |
| --- | --- | --- | --- |
| Dashboard PRO | Retail operations leads | LLM upgrade of the current dashboard: ask questions in plain language, generate reports and promotion ideas, with less dependence on a business analyst | [1 Pager - Product Requirements Document: Dashboard PRO](https://mishipay.atlassian.net/wiki/spaces/PROD/pages/3965976593/1+Pager+-+Product+Requirements+Document+Dashboard+PRO) |
| Retail Agent / Co-Pilot | Retail operations leads | Proposed AI agent for merchandise ordering, site setup, goals, promotions, and product copy. Framed as a response to Walmart demand | [1 Pager - Product Requirements Document: Retail Agent/Co-Pilot](https://mishipay.atlassian.net/wiki/spaces/PROD/pages/3966009362/1+Pager+-+Product+Requirements+Document+Retail+Agent+Co-Pilot) |
| All-in-1 system with Odoo | SME retailers | Proposed SaaS that deploys Odoo and bundles SCO, kiosk, mPOS, Scan & Go, and a cash register, with self-service activation | [1 Pager - Product Requirements Document: All-in-1 MishiPay System with Odoo](https://mishipay.atlassian.net/wiki/spaces/PROD/pages/3966271501/1+Pager+-+Product+Requirements+Document+All-in-1+MishiPay+System+with+Odoo) |
| Computer vision + RFID kiosk | Stadiums, arenas, and food-and-beverage sites | Proposed kiosk that uses RFID and computer vision to scan faster and reduce theft | [1 Pager - PRD Computer Vision + RFID Kiosk](https://mishipay.atlassian.net/wiki/spaces/PROD/pages/3965779984/1+Pager+-+PRD+Computer+Vision+RFID+Kiosk) |

An older Product-space page, [Computer Vision - MishiPay Shrinkage Solution](https://mishipay.atlassian.net/wiki/spaces/PROD/pages/3129671683/Computer+Vision+-+MishiPay+Shrinkage+Solution) (5 Jan 2022), is a sales question about proving that self-checkout does not increase theft. **To validate** as a product. It was not read in full and is not treated as a shipped product.

## Support Desk

| | |
| --- | --- |
| Name | Support Desk |
| Key | `SRV1` |
| Space id | `1321402700` |
| Type | global, status current |
| URL | https://mishipay.atlassian.net/wiki/spaces/SRV1 |
| Homepage | [Support Organisation](https://mishipay.atlassian.net/wiki/spaces/SRV1/overview) (page `1321402827`), created 23 Jan 2020 (5:09 am IST), last edited 14 Feb 2022 (4:16 pm IST) |
| Description | Empty. No space instructions |
| Labels | `favourite`, `knowledge-bases` |

**Purpose, as written.** The space description does not state one. The homepage is the default Confluence knowledge-base welcome: a shared wiki the team can use to deflect help-desk requests, plus a short "frequently used" list (architecture, how to find an order id, how to find a basket id) and links to webapp environments. [Tools and access for Support team](https://mishipay.atlassian.net/wiki/spaces/SRV1/pages/3055190024/Tools+and+access+for+Support+team) (5 Oct 2021) says Support is the first point of contact for a MishiPay issue and should collect the store or region and basic order information before a technical escalation. That role statement is from 2021. **To validate** that it is still how the team works.

**Size, counted on 9 Dec 2026.** 152 current pages. 0 blog posts, 0 whiteboards, 0 databases, 0 folders. 1 embed ([Steps to configure Verifone M400 Device](https://mishipay.atlassian.net/wiki/spaces/SRV1/embed/3628498947)). A combined search of those types plus attachments returned 811 items, so the attachment count is 810 by subtraction. Blogs, databases, whiteboards, slides, and folders are enabled on the space and unused. The homepage is a live-capable space; at least one child ([Avolta Retail and mPOS](https://mishipay.atlassian.net/wiki/spaces/SRV1/pages/4580999170/Avolta+Retail+and+mPOS)) is a live page.

**Top-level structure.** The homepage has 47 direct children. The call returned no further page. Only some hubs were opened. About 39 of the 152 pages sit deeper than that and were not listed.

Hubs:

- [How-to articles](https://mishipay.atlassian.net/wiki/spaces/SRV1/pages/3010854915/How-to+articles) — 31 children. Procedures: inventory and promotion checks, kiosk and Elo setup, bundles, store creation for specific retailers, scanner and printer setup. One child is the Verifone embed.
- [Troubleshooting articles](https://mishipay.atlassian.net/wiki/spaces/SRV1/pages/3088449538/Troubleshooting+articles) — 11 children: basket discrepancy, item not scanning, item not found, pricing, promotions, refunds, incorrect item name, payment-captured analytics, deactivating a user, dashboard user creation, and a SQL lookup page.
- [Retailers](https://mishipay.atlassian.net/wiki/spaces/SRV1/pages/3427139600/Retailers) — 21 children, one page per retailer or banner (including Flying Tiger, Hudson, Walmart, Event Network, Avolta, and others).
- [Standard Responses](https://mishipay.atlassian.net/wiki/spaces/SRV1/pages/3055321089/Standard+Responses) — no children. One page of canned ticket replies (last edited 23 Apr 2023). Not copied here.
- [Tools and access for Support team](https://mishipay.atlassian.net/wiki/spaces/SRV1/pages/3055190024/Tools+and+access+for+Support+team) — no children. First-line intake note from 2021.
- [SLA breach Impact Analysis for SRV's](https://mishipay.atlassian.net/wiki/spaces/SRV1/pages/3098214401/SLA+breach+Impact+Analysis+for+SRV+s) — parent plus two 2021 monthly breach write-ups.
- [Shoppers FAQ](https://mishipay.atlassian.net/wiki/spaces/SRV1/pages/3082190863/Shoppers+FAQ), [MishiPay Architecture](https://mishipay.atlassian.net/wiki/spaces/SRV1/pages/2997223432/MishiPay+Architecture) (support reference diagram, summary says it is for the support organisation), [Monitoring & Alerts System](https://mishipay.atlassian.net/wiki/spaces/SRV1/pages/3294232577/Monitoring+Alerts+System) (no children), [PAYMENT](https://mishipay.atlassian.net/wiki/spaces/SRV1/pages/3397353473/PAYMENT), [POSLOGs](https://mishipay.atlassian.net/wiki/spaces/SRV1/pages/3377823753/POSLOGs), [MDM Tool](https://mishipay.atlassian.net/wiki/spaces/SRV1/pages/3371630599/MDM+Tool).

The other root pages are loose how-tos, checklists, RCA write-ups, and retailer user journeys. The homepage itself says the space was for creating pages quickly without worrying about structure, and that shows: store setup, SQL notes, and RCAs sit beside the hubs.

**What kind of content is here.**

| Kind | What was found |
| --- | --- |
| Runbooks | No page titled runbook or playbook. The how-to hub and many root pages are the runbooks: store creation, device bundles, kiosk enrolment, MDM, Wi-Fi, printer and scanner setup, new-store checklist. |
| Ticket templates | [Standard Responses](https://mishipay.atlassian.net/wiki/spaces/SRV1/pages/3055321089/Standard+Responses) (reply text for new tickets and follow-ups). [Downtime email Templates](https://mishipay.atlassian.net/wiki/spaces/SRV1/pages/3375955985/Downtime+email+Templates) (sample customer emails, last edited 19 Oct 2023). Bodies were not copied. |
| SLAs | No current SLA policy with targets was found. The 17 Nov 2021 parent page defines an SLA as the commitment to customers and says support is bound by it. Children are impact notes for August 2021 and October 2021 breaches. Numeric targets were not in the summary that was read. **To validate** whether a current SLA lives in Jira Service Management rather than this space. |
| Macros | No macro library. The homepage uses Confluence layout macros (search and navigation). The export drops them. |
| Other | Retailer notes, RCAs, a support dashboard PRD (not read), monitoring page (not read past the title and an empty child list), and database lookup notes. Those lookup pages were not opened, because they are likely to contain queries and access steps. |

**What in this space could be automated later.** Not done in this pass.

1. Canned replies and downtime announcements, from Standard Responses and Downtime email Templates.
2. Repeated store-creation and device-bundle steps. The how-to hub has the same shape for more than one retailer.
3. First-line troubleshooting for scan, price, promotion, refund, and basket issues, as questions to ask before an engineering handoff.
4. The new-store production checklist, as a case checklist rather than a free-text page.
5. The 2021 intake note: capture store or region and order identity on the ticket before escalation.

Do not automate the database, SQL, or access pages. They were not copied, and they are the wrong source for an agent.

A tighter tree for coordination is in `/cursor/stores/bc-4fd7dd62-bc04-4a68-a0c4-7fedee69f686/internal/support-desk-inventory.md`.

## Gaps

- No official "what is MishiPay" or product-catalogue page. Company positioning in the cash-desk PRD is draft marketing copy.
- Scan & Go has no general PRD. PS_20, SCO versus kiosk, Click & Collect, and "cash register" versus "cash desk" are unnamed or inconsistent. **To validate.**
- Kiosk, cash desk, and mPOS definitions are 2022–2023 drafts or a review PRD. The architecture page is newer (Aug 2025) but describes infrastructure, not shopper journeys.
- Dashboard PRO, Retail Agent, the Odoo bundle, and the computer-vision kiosk are proposals from 19 Feb 2025, not confirmed products.
- Support Desk has an empty description, a homepage last edited in Feb 2022, and no current SLA targets in the pages that were read.
- The space has no pages titled runbook, playbook, or macro. Procedures are how-to pages, many of them at the root.
- 39 pages were not opened. Retailer page bodies, the support dashboard PRD, monitoring, payment, and FAQ bodies were not read.
- Client requirement copies in other spaces (for example Flying Tiger work-item mirrors) were skipped on purpose. They are not product overviews.

## Sources

**Company and platform**

- [MishiPay Infra and Architecture](https://mishipay.atlassian.net/wiki/spaces/MSA/pages/4193648642/MishiPay+Infra+and+Architecture) — Mishipay System Architecture, 20 Aug 2025
- [Mishipay Features](https://mishipay.atlassian.net/wiki/spaces/DEV/pages/2741338127/Mishipay+Features) — dev, 2 Nov 2022
- [Dashboard menu visibility: permissions, store type, and features](https://mishipay.atlassian.net/wiki/spaces/~7120208a4488655aa54b50b9fde78f1a9991c4/pages/5000232961/Dashboard+menu+visibility+permissions+store+type+and+features) — personal space, 27 Nov 2026

**Product requirements**

- [PRD - KIOSK](https://mishipay.atlassian.net/wiki/spaces/PROD/pages/3122593802/PRD+-+KIOSK) — Product, draft, 8 Feb 2022
- [PRD - Cash Desk New 2.0](https://mishipay.atlassian.net/wiki/spaces/PROD/pages/3359637505/PRD+-+Cash+Desk+New+2.0) — Product, draft, 18 Mar 2023
- [PRD - mPOS](https://mishipay.atlassian.net/wiki/spaces/MPOS/pages/3383099393/PRD+-+mPOS) — MPOS, review, 16 May 2023
- [1 Pager - Product Requirements Document: Dashboard PRO](https://mishipay.atlassian.net/wiki/spaces/PROD/pages/3965976593/1+Pager+-+Product+Requirements+Document+Dashboard+PRO)
- [1 Pager - Product Requirements Document: Retail Agent/Co-Pilot](https://mishipay.atlassian.net/wiki/spaces/PROD/pages/3966009362/1+Pager+-+Product+Requirements+Document+Retail+Agent+Co-Pilot)
- [1 Pager - Product Requirements Document: All-in-1 MishiPay System with Odoo](https://mishipay.atlassian.net/wiki/spaces/PROD/pages/3966271501/1+Pager+-+Product+Requirements+Document+All-in-1+MishiPay+System+with+Odoo)
- [1 Pager - PRD Computer Vision + RFID Kiosk](https://mishipay.atlassian.net/wiki/spaces/PROD/pages/3965779984/1+Pager+-+PRD+Computer+Vision+RFID+Kiosk)

**Support Desk**

- Space home: https://mishipay.atlassian.net/wiki/spaces/SRV1
- [Support Organisation](https://mishipay.atlassian.net/wiki/spaces/SRV1/overview)
- [How-to articles](https://mishipay.atlassian.net/wiki/spaces/SRV1/pages/3010854915/How-to+articles)
- [Troubleshooting articles](https://mishipay.atlassian.net/wiki/spaces/SRV1/pages/3088449538/Troubleshooting+articles)
- [Retailers](https://mishipay.atlassian.net/wiki/spaces/SRV1/pages/3427139600/Retailers)
- [Standard Responses](https://mishipay.atlassian.net/wiki/spaces/SRV1/pages/3055321089/Standard+Responses)
- [Downtime email Templates](https://mishipay.atlassian.net/wiki/spaces/SRV1/pages/3375955985/Downtime+email+Templates)
- [SLA breach Impact Analysis for SRV's](https://mishipay.atlassian.net/wiki/spaces/SRV1/pages/3098214401/SLA+breach+Impact+Analysis+for+SRV+s)
- [Tools and access for Support team](https://mishipay.atlassian.net/wiki/spaces/SRV1/pages/3055190024/Tools+and+access+for+Support+team)
