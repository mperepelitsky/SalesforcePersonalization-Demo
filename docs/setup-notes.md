# Einstein Personalization — Demo Setup Notes

Step-by-step guide for manually configuring the Salesforce Data Cloud org to support this demo. These steps must be completed in the Data Cloud UI (no CLI path exists for most of them).

Reference docs: `C:\Programming\Salesforce\MC Next\Personalization\docs\`

---

## Prerequisites

- [ ] Partner Demo Org provisioned with Data Cloud + Einstein Personalization SKUs
- [ ] Real-Time Sub-Second Profile license activated
- [ ] Access to the demo website

---

## Step 1 — Deploy Foundational Data

Run the Foundational Data deployment to create the base Data Model Objects (DMOs) needed by EP.

1. Go to **Setup > Data Cloud > Einstein Personalization**
2. Click **Deploy Foundational Data**
3. Wait for completion — this creates Goods Product, Unified Individual, Product Browse Engagement, Shopping Cart Engagement, Sales Order Product Engagement, etc.

Reference: https://help.salesforce.com/s/articleView?id=sf.persnl_setup_deploy_foundational_data.htm&type=5

---

## Step 2 — Create Website Connector

1. Go to **Data Cloud > Website Connectors > New**
2. Select **Website** type
3. Name: `Demo Ecom Site`
4. Enter the demo site domain (e.g., `example.com`)
5. Save — note the connector ID for `.env`

Reference: https://developer.salesforce.com/docs/marketing/einstein-personalization/guide/integrate-salesforce-interactions-sdk.html#create-a-website-connector

---

## Step 3 — Upload Schema

> ⚠️ Schema is **additive only** — review `schema/full-schema.json` carefully before uploading. Fields/events cannot be removed after upload.

1. First, build the combined schema:
   ```bash
   node scripts/build-schema.js
   ```
2. In Data Cloud, go to **Website Connectors > Demo Ecom Site > Schema**
3. Click **Upload Schema**
4. Select `schema/full-schema.json`
5. Verify all 13 event types are listed (8 engagement + 5 profile)

---

## Step 4 — Map Data Stream Fields

After schema upload, map each event type to Data Model Objects:

| Schema Event Type     | Category   | DMO Mapping Target                          |
|-----------------------|------------|---------------------------------------------|
| `browse`              | Engagement | Product Browse Engagement                   |
| `catalog`             | Engagement | Product Browse Engagement (+ attributes)    |
| `cart`                | Engagement | Shopping Cart Engagement                    |
| `cartItem`            | Engagement | Shopping Cart Engagement (line items)        |
| `order`               | Engagement | Sales Order Product Engagement              |
| `orderItem`           | Engagement | Sales Order Product Engagement (line items) |
| `bannerEngagement`    | Engagement | User Engagement (or custom)                 |
| `consentLog`          | Engagement | Consent (built-in DMO)                      |
| `identity`            | Profile    | Unified Individual                          |
| `contactPointEmail`   | Profile    | Contact Point Email                         |
| `contactPointPhone`   | Profile    | Contact Point Phone                         |
| `contactPointAddress` | Profile    | Contact Point Address                       |
| `partyIdentification` | Profile    | Party Identification                        |

**Critical**: Set Update Mode to **Partial** (NOT Incremental) for all streams.

Reference: https://developer.salesforce.com/docs/marketing/einstein-personalization/guide/integrate-salesforce-interactions-sdk.html#map-website-connector-object-fields

---

## Step 5 — Upload Sitemap

> Replace all `TODO_*` values in `sitemap/sitemap.js` before uploading.

1. In Data Cloud, go to **Website Connectors > Demo Ecom Site > Sitemap**
2. Click **Upload Sitemap**
3. Select `sitemap/sitemap.js`

---

## Step 6 — Configure Identity Resolution

1. Go to **Data Cloud > Identity Resolutions > New**
2. Name: `Demo Ecom IR`
3. Primary DMO: **Unified Individual**
4. Match rules (exact match):
   - `deviceId` (from all behavioral events)
   - `email` (from Contact Point Email)
   - `userId` (from Party Identification, if applicable)
5. Save and **Run** the identity resolution
6. Verify unified profiles appear in Data Cloud

Reference: https://help.salesforce.com/s/articleView?id=data.c360_a_identity_resolution_match_type_compare.htm&type=5

---

## Step 7 — Create Real-Time Profile Data Graph

Required for sub-second personalization decisions.

1. Go to **Data Cloud > Data Graphs > New**
2. Type: **Real-Time Profile**
3. Name: `Demo RT Profile DG`
4. Root object: **Unified Individual**
5. Add related objects:
   - Product Browse Engagement
   - Shopping Cart Engagement
   - Sales Order Product Engagement
   - Contact Point Email
   - Segments (once created)
   - Calculated Insights (once created)
6. Cache settings (demo env):
   - Cache Duration: **No more than 5 days**
   - Max Records: **5,000**

---

## Step 8 — Create Item Data Graph (for Recommendations)

1. Go to **Data Cloud > Data Graphs > New**
2. Type: **Near Real-Time Item**
3. Name: `Demo Item DG`
4. Root object: **Goods Product**
5. Add: Product SKU field (required for Maximize Revenue recommender)
6. Add any Calculated Insights for product targeting

---

## Step 9 — Create Personalization Points

One Personalization Point per content zone defined in the sitemap.

1. Go to **Einstein Personalization > Personalization Points > New**
2. Create one for each content zone:

| Name                    | Page    | Content Zone Key          |
|-------------------------|---------|---------------------------|
| Home Hero Banner        | Home    | `hero_banner`             |
| Home Recommendations 1  | Home    | `recommendations_1`       |
| Home Recommendations 2  | Home    | `recommendations_2`       |
| PLP Recs Header         | PLP     | `recs_header`             |
| PLP Recs Featured       | PLP     | `recs_featured`           |
| PDP You May Like        | PDP     | `recs_you_may_like`       |
| PDP Frequently Bought   | PDP     | `recs_frequently_bought`  |
| Cart Upsell             | Cart    | `recs_upsell`             |
| Checkout Last Chance    | Checkout| `recs_last_chance`        |
| Search Recs             | Search  | `recs_search`             |

3. Copy each PP ID into `config/personalization.js`

---

## Step 10 — Create Recommenders (for Recommendation PP types)

**ML-Based (Objective):**
1. Go to **Einstein Personalization > Recommenders > New > Objective-Based**
2. Objective: `Maximize Revenue` or `Maximize Click`
3. Training data required: Unified Individual, Goods Product, Product Browse Engagement, Sales Order Product Engagement, Shopping Cart Engagement

**Rules-Based:**
1. Create a Calculated Insight first (e.g., top sellers by browse count)
2. Create Recommender > Rules-Based, link the CI as Sort Measure

---

## Step 11 — Create Decisions and Publish

1. Go to **Einstein Personalization > Decisions > New**
2. Link to a Personalization Point
3. Set targeting rules (audience, context, priority)
4. Configure content (Manual Content attributes or Recommendations)
5. Set status to **Live** (only Live decisions are evaluated)

---

## Step 12 — Test End-to-End

1. Open the demo site URL with `?sf_personalization_wpm` appended
2. Open browser console — confirm `SalesforceInteractions` events are firing
3. Navigate through Home → PLP → PDP → Cart → Checkout → Order Confirmation
4. Check **Data Cloud > Pipeline Analytics** — confirm events are arriving
5. Verify unified profiles are populating in Data Cloud
6. Check personalization zones are rendering content on each page

---

## Step 13 — Install Analytics Dashboard (Optional)

Reference: https://help.salesforce.com/s/articleView?id=sf.persnl_setup_install_pers_pipeline_dashboard.htm&type=5

---

## Useful sf CLI Commands

```bash
# Authenticate to org
sf org login web --alias my-ep-demo-org

# Display org details (get access token)
sf org display --target-org my-ep-demo-org

# Open org in browser
sf org open --target-org my-ep-demo-org

# Run SOQL query
sf data query --query "SELECT Id, Name FROM DataStream__c" --target-org my-ep-demo-org
```
