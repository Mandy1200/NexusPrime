import random
from typing import Dict
from app.models.events import SimulationResult

class RouteSimulator:
    def run_scenario(self, ship_id: str, strategy: Dict) -> Dict:
        """
        Mock SimPy simulation execution.
        """
        # Deterministic randomness based on strategy for demo consistency
        base_seed = len(strategy["name"])
        random.seed(base_seed)
        
        delay = 0
        cost = 10000
        risk = 10
        route_change = False
        
        if strategy["action"] == "reroute":
            delay = random.uniform(24, 48)
            cost += random.uniform(5000, 15000)
            risk = random.uniform(5, 15)
            route_change = True
        elif strategy["action"] == "hold":
            delay = strategy["params"].get("duration_hours", 24)
            cost += delay * 100 # Port fees
            risk = 0
        elif strategy["action"] == "accelerate":
            cost += random.uniform(20000, 50000) # Fuel burn
            delay = random.uniform(-10, 0)
            risk = random.uniform(20, 50)
            
        return {
            "scenario_id": strategy["id"],
            "ship_id": ship_id,
            "strategy_name": strategy["name"],
            "route_change": route_change,
            "estimated_delay_hours": round(delay, 1),
            "cost_increase": round(cost, 2),
            "risk_score": round(risk, 1),
            "path_points": [] # Mock path
        }
