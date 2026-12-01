# NOVAFLEXA GLOBAL — Homepage V1.0

A responsive Next.js homepage starter for **NOVAFLEXA GLOBAL — Institutional Intelligence & Smart Money Analytics**.

## Run locally

1. Install Node.js (18.17+ recommended).
2. Extract this project.
3. Run `npm install`.
4. Run `npm run dev`.
5. Open `http://localhost:3000`.

## Important implementation notes

- Market values on the homepage are explicitly illustrative placeholders, not live quotes.
- No financial data provider, authentication, payments, database, or AI API is connected yet.
- Do not present institutional holdings disclosures as real-time transactions. Regulatory filings are published with delays.
- Before launch, connect licensed market-data sources, add backend APIs, implement secure authentication and role-based access, and obtain legal review for financial research and subscription disclosures.
- Update metadata, privacy policy, terms, risk disclosures, and contact details before public release.

## Suggested next build steps

1. Add a FastAPI backend and PostgreSQL schema.
2. Add verified data-provider adapters with source and timestamp metadata.
3. Implement Free / Professional / Institutional entitlements.
4. Add administrator MFA and audit logs.
5. Connect NOVAFLEXA AI CORE to approved, sourced data only.
