from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
from typing import Literal

app = FastAPI(
    title="MarketScout AI API",
    description="Product research and small-batch resale management for Karachi sellers.",
    version="0.1.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class ProfitRequest(BaseModel):
    purchase_price: float = Field(ge=0)
    selling_price: float = Field(ge=0)
    quantity: int = Field(ge=1)
    packaging_per_unit: float = Field(default=0, ge=0)
    delivery_subsidy_per_unit: float = Field(default=0, ge=0)
    other_cost_per_unit: float = Field(default=0, ge=0)

class OpportunityInput(BaseModel):
    demand_signal: int = Field(ge=0, le=100)
    competition_score: int = Field(ge=0, le=100, description="Higher means more competition")
    margin_score: int = Field(ge=0, le=100)
    price_stability: int = Field(ge=0, le=100)
    product_risk: int = Field(ge=0, le=100, description="Higher means more risk")

@app.get("/health")
def health():
    return {"status": "ok", "service": "marketscout-api"}

@app.get("/api/config")
def config():
    return {
        "currency": "PKR",
        "market": "Karachi, Pakistan",
        "starting_capital": 15000,
        "inventory_budget_ceiling": 9000,
        "ai_provider_configured": False,
        "research_mode": "manual_and_demo",
    }

@app.post("/api/calculations/profit")
def calculate_profit(data: ProfitRequest):
    cost_per_unit = (
        data.purchase_price
        + data.packaging_per_unit
        + data.delivery_subsidy_per_unit
        + data.other_cost_per_unit
    )
    profit_per_unit = data.selling_price - cost_per_unit
    total_profit = profit_per_unit * data.quantity
    revenue = data.selling_price * data.quantity
    total_cost = cost_per_unit * data.quantity
    return {
        "currency": "PKR",
        "cost_per_unit": round(cost_per_unit, 2),
        "profit_per_unit": round(profit_per_unit, 2),
        "total_revenue": round(revenue, 2),
        "total_cost": round(total_cost, 2),
        "total_profit": round(total_profit, 2),
        "margin_percent": round((profit_per_unit / data.selling_price) * 100, 2) if data.selling_price else 0,
    }

@app.post("/api/opportunities/score")
def score_opportunity(data: OpportunityInput):
    score = round(
        data.demand_signal * 0.30
        + (100 - data.competition_score) * 0.20
        + data.margin_score * 0.25
        + data.price_stability * 0.10
        + (100 - data.product_risk) * 0.15
    )
    label = "Strong test candidate" if score >= 75 else "Needs validation" if score >= 55 else "Avoid for now"
    return {"score": score, "label": label, "method": "transparent_rules_v1"}

@app.get("/api/opportunities")
def opportunities():
    # Clearly marked sample records. Replace with permitted research-source adapters.
    return {
        "mode": "demo",
        "items": [
            {"id": "demo-1", "name": "Rechargeable LED light", "category": "Home & electronics", "purchase_price": 650, "target_price": 1050, "estimated_costs": 100, "demand_signal": 72, "competition_score": 38, "margin_score": 70, "price_stability": 65, "product_risk": 25, "source": "Illustrative sample", "score": 72},
            {"id": "demo-2", "name": "Car phone holder", "category": "Automotive", "purchase_price": 450, "target_price": 850, "estimated_costs": 80, "demand_signal": 66, "competition_score": 55, "margin_score": 76, "price_stability": 70, "product_risk": 15, "source": "Illustrative sample", "score": 67},
            {"id": "demo-3", "name": "Mini rechargeable fan", "category": "Electronics", "purchase_price": 900, "target_price": 1500, "estimated_costs": 130, "demand_signal": 75, "competition_score": 48, "margin_score": 72, "price_stability": 58, "product_risk": 35, "source": "Illustrative sample", "score": 68}
        ]
    }
