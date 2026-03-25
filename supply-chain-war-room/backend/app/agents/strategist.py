import logging
import asyncio
from typing import List
from app.models.events import ExternalEvent
from app.streaming.server import manager as ws_manager
from app.agents.simulation import SimulationAgent

logger = logging.getLogger(__name__)

class StrategistAgent:
    def __init__(self):
        self.name = "Strategist Agent"

    async def run(self, event: ExternalEvent, ships: List[str], trace_id: str):
        logger.info(f"[{self.name}] Formulating strategies for {ships}")
        
        await ws_manager.broadcast({
            "type": "agent_update",
            "agent": self.name,
            "status": "active",
            "message": "Retrieving shipping manifests and fuel statuses...",
            "trace_id": trace_id
        })
        
        await asyncio.sleep(1.5)
        
        # Mock Strategies
        strategies = [
            {"id": "strat_1", "name": "Immediate Reroute (Suez)", "action": "reroute", "params": {"via": "Suez"}},
            {"id": "strat_2", "name": "Hold at Port (Singapore)", "action": "hold", "params": {"duration_hours": 24}},
            {"id": "strat_3", "name": "Accelerate to beat Storm", "action": "accelerate", "params": {"speed_knots": 22}}
        ]
        
        await ws_manager.broadcast({
            "type": "agent_update",
            "agent": self.name,
            "status": "success",
            "message": f"Generated {len(strategies)} candidate strategies. Dispatching to Simulator...",
            "trace_id": trace_id
        })
        
        # Trigger Simulations
        simulator = SimulationAgent()
        await simulator.run(strategies, ships, trace_id)
