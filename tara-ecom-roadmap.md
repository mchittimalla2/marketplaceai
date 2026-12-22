# Tara ECOM roadmap

**Marketplace AI · Commerce product plan**

*Your store. Your business. One intelligent assistant.*

From the first customer click to the final delivery, Tara helps you manage your business around the clock.

This document expands the [Marketplace AI company roadmap](roadmap.md). The [public walkthrough](https://marketplaceai.io/#ecommerce) and [order flow](https://marketplaceai.io/#order-flow) illustrate sample operations. The hosted platform, integrations, plans, and service agreements below are proposed capabilities and commercial experiments.

## 1. Product direction

Build a plug-and-play AI commerce platform. A merchant should be able to subscribe, configure a business, import products, and manage daily operations without hiring a developer.

We considered three paths.

| Path | Scope | Decision |
| --- | --- | --- |
| A | Build a complete hosted storefront builder with commerce operations | Keep as an expansion option |
| B | Connect to existing stores and improve operations without migration | Start here |
| C | Offer both paths on one shared operations platform | Long-term direction |

Build the operations engine first. Offer storefront setup as a professional service using existing infrastructure while validating demand for a self-service builder. Do not commit to feature parity with Shopify before testing whether customers will pay for it.

### Two ways to adopt Tara ECOM

| Capability | Tara ECOM Store | Tara ECOM Connect |
| --- | --- | --- |
| Ideal customer | Business starting online | Merchant with an existing store |
| Storefront | Launch using a template and business branding | Keep the current customer experience |
| Domain | Map a custom domain | Retain the existing domain |
| Integration | Built into the storefront offering | Connector, plugin, or API |
| Operations | Inventory, orders, customers, vendors, and fulfillment | Same workspace with permissions determined by the connected store |
| AI assistant | Tara ECOM | Tara ECOM |

Candidate businesses include plant nurseries, clothing retailers, handmade product sellers, and direct-to-consumer brands. Climoraone is a potential first pilot for multi-supplier, artisan-led commerce.

## 2. Merchant onboarding

Target a first successful **test order within 15 minutes** once the merchant has the necessary information and access. Measure time to first value separately from external approvals, payment verification, and domain setup.

```mermaid
flowchart TD
    A[Create business account] --> B[Choose plan or agreement]
    B --> C[Enter business details]
    C --> D{Existing website?}
    D -->|Yes| E[Authorize store connector]
    D -->|No| F[Choose template and branding]
    E --> G[Import and verify products]
    F --> G
    G --> H[Configure payments and delivery]
    H --> I[Set Tara permissions and notifications]
    I --> J[Run a test order]
    J --> K{Records match?}
    K -->|Yes| L[Enable live operations]
    K -->|No| M[Resolve mapping or access issue]
    M --> J
```

Start Connect customers with read-only imports. Show which system owns each record and let the merchant review product mappings, currency, time zone, suppliers, staff permissions, and alert recipients. Preview the effect of an automation before enabling it.

## 3. Business workspace

| Module | Intended capabilities |
| --- | --- |
| Dashboard | Sales, orders, revenue, estimated profit where cost data exists, and outstanding exceptions |
| Products | Catalog, categories, variants, SKUs, and pricing |
| Inventory | Stock levels, reservations, low-stock warnings, replenishment, and adjustments |
| Orders | Payment status, processing, cancellations, refunds, and returns |
| Customers | Customer records, purchase history, preferences, and retention |
| Vendors | Supplier details, purchase orders, lead times, payments, and follow-ups |
| Delivery | Pickup requests, carrier assignment, shipment tracking, and delayed delivery alerts |
| Finance | Expenses, invoices, sales records, refunds, and payment reconciliation |
| Marketing | Promotions, coupons, campaigns, and performance reporting |
| Team | Employee invitations, permissions, ownership, handoffs, and tasks |
| Tara AI | Natural-language questions, recommendations, approval requests, and automation |
| Settings | Branding, domain, integrations, subscriptions, notification preferences, and usage limits |

## 4. One order from checkout to delivery

Use the existing plant-shop story as an acceptance scenario. The website illustrates a successful order. The implementation must also handle failure and retries.

1. Maya places order #1048 for one $69 Monstera. Notify the owner of the new order through the enabled channel.
2. Available stock changes from five to four. If the connected store already deducted the item, mirror that change exactly once. Flag low stock.
3. Verify the payment state with the payment or commerce provider. Hold unconfirmed orders. Release reservations appropriately on failure or cancellation.
4. Once payment is confirmed, send Maya a receipt, update the customer record, and coordinate courier pickup and a CRM packing task for Priya.
5. Priya marks the order ready. A courier scan records the handoff and starts tracking under MP1048.
6. Send the owner and customer pickup, shipment, delay, and delivery updates according to their preferences. Assign a person to resolve missed pickups.
7. Reconcile the sale, fees, inventory, and financial records. Close the task when delivery is confirmed. Track refunds and returns separately.
8. In the sample, weekly sales rose from 14 to 21 units. Four remain, about 32 hours of cover at three per day. Draft a reorder for 45 to reach 42 units of two-week demand plus seven in reserve, assuming no inbound stock. Flag supplier lead time and seek approval.

## 5. Tara ECOM as a business assistant

### Illustrative morning WhatsApp briefing

> Good morning! Yesterday’s revenue was $4,850 across 48 orders, up 18% against the comparison period. Six deliveries are pending and three products are low on stock. The Monstera was your best seller.
>
> Monstera sales increased 35% this week. At the current pace, inventory will run out in two days. Would you like me to prepare a purchase order?

### Illustrative owner conversation

> **Owner** — Order 50 plants from my regular vendor.
>
> **Tara** — I prepared a draft for Evergreen Nursery. Quantity 50, estimated cost $1,250, expected delivery Friday.
>
> **Approve** · **Modify** · **Cancel**

Send the purchase order only after an authorized user approves the final vendor, quantity, currency, cost, and terms. Record the decision, supplier acknowledgment, and receipt. Never treat a draft as a completed purchase.

### Questions Tara should support

- Which products generate the highest profit?
- Who are my top ten customers?
- Why did sales decrease this month?
- Which vendor payments are pending?
- Can you prepare a weekend promotional campaign?
- Which orders are delayed by more than three days?
- Which employee has the most pending tasks?

Use verified order and inventory data for calculations. Show the period, source, assumptions, and missing information. Separate possible explanations from confirmed causes. Let the owner choose email, dashboard, and opt-in WhatsApp alerts. Escalate urgent exceptions and group routine messages into a digest.

## 6. Shared platform and isolation

Maintain one configurable product and release improvements centrally. Each organization has its own branding, domain, staff, permissions, products, inventory, customers, financial records, integrations, AI configuration, subscription, and usage limits.

```mermaid
flowchart TD
    A[Hosted store] --> C[Commerce operations]
    B[Existing store connector] --> C
    C --> D[Orders and stock]
    C --> E[Suppliers and fulfillment]
    D --> F[Tara recommendations]
    E --> F
    F --> G{Approval required?}
    G -->|Yes| H[Authorized reviewer]
    H -->|Approve| I[Execute and record]
    H -->|Reject| J[Cancel or revise]
    G -->|No| I
    I --> K[Merchant updates and CRM tasks]
```

Share identity, organization management, subscriptions, audit history, and messaging with Tara CRM. Enforce tenant separation in data access, jobs, files, and credentials. Make incoming events safe to retry, prevent duplicate inventory deductions and messages, and reconcile against the originating store. Start with one connector and a common internal model for products, orders, and fulfillment.

The [company roadmap](roadmap.md) contains the proposed Azure architecture. Prefer managed checkout and payment providers. Keep store payments separate from the merchant’s Tara subscription.

## 7. Commercial model

Offer recurring subscriptions and negotiated agreements. Charge separately for custom storefronts, data migration, integrations, onboarding, and dedicated support where appropriate. Document support expectations, usage allowances, overages, data access, and cancellation terms. The figures below are hypotheses in USD, not published offers.

| Feature | Starter | Growth | Business |
| --- | ---: | ---: | ---: |
| Monthly subscription | $29 | $79 | $149 |
| Products | 100 | 1,000 | 10,000 |
| Employees | 2 | 10 | 30 |
| Order management | Included | Included | Included |
| Inventory management | Included | Included | Included |
| Tara AI | Basic | Advanced | Advanced |
| WhatsApp automation | — | Included | Included |
| Vendor management | — | Included | Included |
| Financial reporting | Basic | Advanced | Advanced |
| API access | — | Limited | Included |
| Custom workflows | — | — | Included |

Consider an annual plan, enterprise agreements, and a combined ECOM and CRM subscription. Test pricing against merchant value, support time, AI and messaging usage, hosting, integration maintenance, acquisition costs, and retention. Validate local pricing independently in each target geography.

## 8. Tara CRM integration

Sell each product independently and enable shared workflows when a customer uses both. A merchant should be able to manage commerce without buying a separate CRM subscription.

| Tara ECOM event | Tara CRM action |
| --- | --- |
| Order received | Create a fulfillment task |
| Payment confirmed | Assign a teammate and deadline |
| Stock below threshold | Create a procurement task |
| Shipment delayed | Escalate to a named owner |
| Customer complaint | Create a support ticket |
| Vendor payment pending | Create a finance reminder |

Keep links between the original order and the CRM task. Preserve notes, logged time, assignment history, and final resolution through handoffs.

## 9. Product roadmap

### Phase 1 — Core business management

- Business registration, onboarding, isolated workspaces, and employee access
- Admin dashboard, product catalog, inventory, orders, and customer records
- One store connection or import path, verified against source data
- A narrow pilot with real merchants before expanding the platform

### Phase 2 — Intelligence and automation

- Tara conversational assistant and business summaries
- Email and WhatsApp notifications with owner preferences
- Sales recommendations, inventory forecasting, and supplier management
- Reviewable purchase orders, exception ownership, and follow-up tracking

### Phase 3 — Commercial rollout

- Self-service subscriptions, usage limits, and negotiated agreements
- Storefront templates, branding, and custom domains
- Payment and shipping integrations, additional third-party connectors, and Tara CRM integration

Collect paid pilot fees before investing in self-service billing. Release these capabilities in smaller increments based on demonstrated demand.

## 10. First investment decision

Keep the two-path vision. Test Connect first with owner-operated merchants coordinating several suppliers. Use Climoraone for operational learning and independent merchants to test willingness to pay.

- Interview 15 merchants in one segment. Review recent examples of missed orders, stockouts, supplier delays, and time spent following up.
- Recruit five independent paid pilots with the same problem. Begin with exports or one read-only integration and a manually reviewed daily action list.
- Track the time saved, issues resolved before dispatch deadlines, recovered contribution margin, support effort, and actual renewals.
- Suggested first decision gate: at least three of five renew at the intended price, customers can demonstrate recurring value, and onboarding and support are repeatable. This is an early signal, not proof of product-market fit.
- If every installation needs bespoke development, price it as an implementation service. If customers only want alerts, reconsider the product scope before hiring a full development team.
- Test Store separately by selling managed storefront launches. Build a self-service editor only after repeated paid requests establish a common need.

**Positioning** — Tara ECOM. Your store. Your business. One intelligent assistant.
