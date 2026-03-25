from pydantic import BaseModel
from typing import Optional, Dict, Any, List
from datetime import datetime

class ExternalEvent(BaseModel):
    type: str  # e.g., "WEATHER_ALERT", "PORT_STRIKE"
    severity: str # "LOW", "MEDIUM", "HIGH", "CRITICAL"
    location: Dict[str, float] # {"lat": ..., "lng": ...}
    description: str
    impacted_assets: List[str] = [] # Ship IDs
    timestamp: datetime = datetime.now()
    trace_id: Optional[str] = None

class SimulationResult(BaseModel):
    scenario_id: str
    route_change: bool
    estimated_delay_hours: float
    cost_increase: float
    risk_score: float # 0-100
    path_points: List[Dict[str, float]] # Visual route

class DecisionRequest(BaseModel):
    decision_id: str
    options: List[SimulationResult]
    recommended_option_id: str
    agent_reasoning: str
    created_at: datetime
    status: str = "PENDING"
