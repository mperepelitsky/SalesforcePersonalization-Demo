# Salesforce Einstein Personalization — E-Com Demo

A full-fledged demo implementation of **Einstein Personalization** (Marketing Cloud Personalization / Data Cloud) for an e-commerce site. Includes the JavaScript sitemap, all Data Cloud schema files, and placeholder org connection config.

---

## Project Structure

```
├── sitemap/
│   └── sitemap.js          ← Upload this to Data Cloud (Website > Sitemap)
├── schema/
│   ├── engagement/         ← Individual engagement event schema sources
│   ├── profile/            ← Individual profile event schema sources
│   └── full-schema.json    ← Combined schema — upload this to Data Cloud
├── config/
│   ├── salesforce.js       ← Org connection config (reads from .env)
│   └── personalization.js  ← Dataspace / personalization point IDs
├── scripts/
│   └── build-schema.js     ← Merges schema/ sources → full-schema.json
└── docs/
    └── setup-notes.md      ← Manual setup steps in Data Cloud UI
```

---

## Quick Start

### 1. Environment Setup
```bash
cp .env.example .env
# Fill in SF_ORG_URL, SF_ACCESS_TOKEN, SF_DATASPACE in .env
```

### 2. Build the Combined Schema
```bash
node scripts/build-schema.js
# Writes schema/full-schema.json — ready to upload to Data Cloud
```

### 3. Upload the Schema to Data Cloud
1. In Salesforce, go to **Data Cloud > Website Connectors**
2. Select your website connector
3. Click **Upload Schema** and select `schema/full-schema.json`
4. Map each event type to its corresponding Data Model Object

> ⚠️ Schema uploads are **additive only** — fields/events cannot be removed once uploaded. Review `schema/full-schema.json` carefully before the first upload.

### 4. Upload the Sitemap
1. In Data Cloud, go to **Website Connectors > your connector > Sitemap**
2. Click **Upload Sitemap** and select `sitemap/sitemap.js`
3. Replace all `// TODO` comments with real URL patterns and DOM selectors for your site

### 5. Test
1. Open the demo site in your browser
2. Append `?sf_personalization_wpm` to the URL
3. Open the browser console — you should see `SalesforceInteractions` events logging
4. Monitor events in **Data Cloud > Pipeline Analytics**

---

## Sitemap Page Types

| Page Type | Interaction eventType | Content Zones |
|---|---|---|
| Default (catch-all) | `userEngagement` | — |
| Home | `userEngagement` | `hero_banner`, `recommendations_1`, `recommendations_2` |
| PLP (Product List) | `userEngagement` | `recs_header`, `recs_featured` |
| PDP (Product Detail) | `productEngagement` | `recs_you_may_like`, `recs_frequently_bought` |
| Cart | `cartEngagement` | `recs_upsell` |
| Checkout | `userEngagement` | `recs_last_chance` |
| Order Confirmation | `orderEngagement` | — |
| Search Results | `userEngagement` | `recs_search` |

---

## Schema Event Types

### Engagement (7 + consent)
- Browse, Catalog, Cart, Cart Item, Order, Order Item, Banner Engagement, Consent

### Profile
- Identity, Contact Point Email, Contact Point Phone, Contact Point Address, Party Identification

---

## Resources
- [Integrate the Salesforce Interactions SDK](https://developer.salesforce.com/docs/marketing/einstein-personalization/guide/integrate-salesforce-interactions-sdk.html)
- [Deploy Foundational Data](https://help.salesforce.com/s/articleView?id=sf.persnl_setup_deploy_foundational_data.htm&type=5)
- [Identity Resolution](https://help.salesforce.com/s/articleView?id=data.c360_a_identity_resolution_match_type_compare.htm&type=5)
- See `docs/setup-notes.md` for step-by-step manual configuration
