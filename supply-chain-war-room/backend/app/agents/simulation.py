import logging
import asyncio
from typing import List, Dict, Any
from app.streaming.server import manager as ws_manager
from app.agents.scorer import ScorerAgent
from app.simulation.engine import RouteSimulator

logger = logging.getLogger(__name__)

class SimulationAgent:
    def __init__(self):
        self.name = "Simulation Agent"
        self.engine = RouteSimulator()

    async def run(self, strategies: List[Dict], ships: List[str], trace_id: str):
        logger.info(f"[{self.name}] Running parallel simulations...")
        
        await ws_manager.broadcast({
            "type": "agent_update",
            "agent": self.name,
            "status": "active",
            "message": f"Spawning {len(strategies) * len(ships)} simulation workers (SimPy)...",
            "trace_id": trace_id
        })
        
        results = []
        for ship in ships:
            for strategy in strategies:
                # In a real app, this would be a Celery task
                sim_result = self.engine.run_scenario(ship, strategy)
                results.append(sim_result)
                
                # Stream partial result
                await ws_manager.broadcast({
                    "type": "simulation_result",
                    "data": sim_result,
                    "trace_id": trace_id
                })
                await asyncio.sleep(0.2) # Visual effect
        
        await ws_manager.broadcast({
            "type": "agent_update",
            "agent": self.name,
            "status": "success",
            "message": "Simulations complete. Aggregating telemetry...",
            "trace_id": trace_id
        })
        
        scorer = ScorerAgent()
        await scorer.run(results, trace_id)
