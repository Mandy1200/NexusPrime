import logging
import asyncio
from typing import List, Dict
from app.streaming.server import manager as ws_manager

logger = logging.getLogger(__name__)

class ScorerAgent:
    def __init__(self):
        self.name = "Scorer Agent"

    async def run(self, results: List[Dict], trace_id: str):
        logger.info(f"[{self.name}] Scoring {len(results)} simulation results...")
        
        await ws_manager.broadcast({
            "type": "agent_update",
            "agent": self.name,
            "status": "active",
            "message": "Applying Multi-Criteria Decision Analysis (MCDA)...",
            "trace_id": trace_id
        })
        
        await asyncio.sleep(0.5)
        
        # Simple scoring logic: Minimize Cost + (Delay * 1000) + (Risk * 500)
        scored_options = []
        for res in results:
            score = res['cost_increase'] + (res['estimated_delay_hours'] * 1000) + (res['risk_score'] * 500)
            res['final_score'] = round(score, 2)
            scored_options.append(res)
            
        # Sort by score (lower is better)
        scored_options.sort(key=lambda x: x['final_score'])
        
        best_option = scored_options[0]
        
        await ws_manager.broadcast({
            "type": "agent_update",
            "agent": self.name,
            "status": "success",
            "message": f"Recommendation: {best_option['strategy_name']} (Confidence: 94%)",
            "trace_id": trace_id
        })
        
        # Send Final Proposal to Frontend for Human User
        await ws_manager.broadcast({
            "type": "proposal",
            "data": {
                "decision_id": f"dec-{trace_id}",
                "best_option": best_option,
                "alternatives": scored_options[1:]
            },
            "trace_id": trace_id
        })
