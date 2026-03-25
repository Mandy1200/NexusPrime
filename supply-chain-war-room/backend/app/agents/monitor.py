import logging
import asyncio
from app.models.events import ExternalEvent
from app.streaming.server import manager as ws_manager
from app.agents.strategist import StrategistAgent

logger = logging.getLogger(__name__)

class MonitorAgent:
    def __init__(self):
        self.name = "Monitor Agent"

    async def run(self, event: ExternalEvent, trace_id: str):
        logger.info(f"[{self.name}] Analyzing event: {event.type}")
        
        # 1. Stream "Thinking" state
        await ws_manager.broadcast({
            "type": "agent_update",
            "agent": self.name,
            "status": "active",
            "message": f"Detected {event.type} at {event.location}. Analyzing impact radius...",
            "trace_id": trace_id
        })
        
        await asyncio.sleep(1) # Simulate processing
        
        # 2. Logic: Identify specific ships (Mock)
        impacted_ships = event.impacted_assets if event.impacted_assets else ["SHIP-101", "SHIP-204"]
        
        await ws_manager.broadcast({
            "type": "agent_update",
            "agent": self.name,
            "status": "success",
            "message": f"Identified {len(impacted_ships)} assets in high-risk zone: {impacted_ships}",
            "trace_id": trace_id
        })
        
        # 3. Handover to Strategist
        strategist = StrategistAgent()
        await strategist.run(event, impacted_ships, trace_id)
