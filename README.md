# Pawprint Fresh – fictional fresh dog food landing page

A conversion-focused landing page for a **fictional** DTC fresh dog food subscription, built as a marketing portfolio piece (no real brand, product or customer data).

**Live demo:** https://yashsarkar1806-creator.github.io/pawprint-fresh-landing/ · Add `?debug=1` to see analytics events · [Positioning brief](https://yashsarkar1806-creator.github.io/pawprint-fresh-landing/brief.html)

## What it shows
- **A/B/C hero test** (sticky per session) with `hero_view` and `cta_click` events.
- **Portion & plan builder**: grams per day from a transparent formula (RER = 70 × kg^0.75 × life-stage and activity factors), delivery plan picker, INR and AUD pricing.
- **Margin-guarded subscribe discounts**: the discount is capped so modelled gross margin never drops below 40%.
- **GA4-style dataLayer events**: `plan_calc`, `plan_select`, `add_to_cart`, `generate_lead`.
- **Lead capture** with validation, consent and a lead score (UTM-aware). Nothing is sent or stored.
- **Positioning & launch brief**: problem, customer, positioning, GTM, pricing, metrics.

## Run and test
```
node test.js          # 29 tests of the pricing, portion, lead and UTM logic
python3 -m http.server   # then open http://localhost:8000
```

## Data & limits
All data is synthetic. Feeding maths is illustrative and **not veterinary advice**. Prices, costs and margins are assumptions. No performance results are claimed.

## Author
Yash Sarkar, Master of Marketing (UWA). MIT licensed.
