# MarketScout AI

A small-batch product research and resale management workspace for a Karachi-based Facebook Marketplace seller.

## Current MVP
- Product opportunity workspace with clearly labelled demo data.
- Manual product and supplier cost entry.
- Profit estimator in PKR.
- Inventory and sales tracking foundation.
- AI provider is optional: the app runs without an AI account using a transparent rules-based scoring engine. Add an LLM API key later for generated explanations, not for core calculations.

## Stack
- Frontend: React, TypeScript, Vite, Tailwind CSS
- Backend: Python, FastAPI, SQLAlchemy, PostgreSQL
- Migrations: Alembic (next setup step)

## Run locally
### Backend
```bash
cd backend
python -m venv .venv
# Windows: .venv\\Scripts\\activate
# macOS/Linux: source .venv/bin/activate
pip install -r requirements.txt
uvicorn app.main:app --reload
```

### Frontend
```bash
cd frontend
npm install
npm run dev
```

The frontend currently uses sample data so it can be explored before connecting a database or AI provider.

## Business guardrails
- Starting capital: PKR 15,000.
- Suggested inventory allocation is a ceiling, not a spending target.
- No automatic purchases or Facebook publishing.
- Marketplace demand scores are estimates, never verified sales counts.
- Verify supplier quality, actual selling prices, delivery costs and platform rules before buying stock.
