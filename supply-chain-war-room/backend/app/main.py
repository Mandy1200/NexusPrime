import os
import logging
from fastapi import FastAPI, WebSocket, Request, BackgroundTasks
from fastapi.middleware.cors import CORSMiddleware
from contextlib import asynccontextmanager
from app.streaming.server import manager as ws_manager
from app.agents.monitor import MonitorAgent
from app.agents.strategist import StrategistAgent
from app.agents.simulation import SimulationAgent
from app.agents.scorer import ScorerAgent
from app.agents.execution import ExecutionAgent
from app.models.events import ExternalEvent, DecisionRequest
from dotenv import load_dotenv

load_dotenv()

# logging setup
logging.basicConfig(level=logging.INFO, format='%(asctime)s - %(name)s - %(levelname)s - %(message)s')
logger = logging.getLogger(__name__)

@asynccontextmanager
async def lifespan(app: FastAPI):
    # Startup: Connect to DBs, Redis
    logger.info("System Startup: Connecting to autonomous core...")
    yield
    # Shutdown
    logger.info("System Shutdown.")

app = FastAPI(title="Nexus Prime - Autonomous Supply Chain War Room", lifespan=lifespan)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# --- Routes ---

@app.get("/health")
def health_check():
    return {"status": "operational", "systems": {"agents": "online", "simulation": "ready"}}

@app.post("/events/trigger")
async def trigger_event(event: ExternalEvent, background_tasks: BackgroundTasks):
    """
    Webhook for external events (Weather, Geopolitics).
    Triggers the Agentic Workflow.
    """
    trace_id = event.trace_id or os.urandom(4).hex()
    logger.info(f"Received Event: {event.type} - Trace: {trace_id}")
    
    # Push initial status to frontend
    await ws_manager.broadcast({
        "type": "alert", 
        "data": event.dict(), 
        "trace_id": trace_id
    })
    
    # Start the Monitor Agent (Entry point to LangGraph)
    monitor = MonitorAgent()
    background_tasks.add_task(monitor.run, event, trace_id)
    
    return {"status": "processing", "trace_id": trace_id}

@app.post("/decisions/{decision_id}/approve")
async def approve_decision(decision_id: str, request: Request):
    """
    Human-in-the-loop approval.
    """
    # Verify user permissions here (Auth mock)
    user = request.headers.get("X-User-ID", "admin")
    logger.info(f"Decision {decision_id} approved by {user}")
    
    executor = ExecutionAgent()
    result = await executor.execute(decision_id, user)
    
    return {"status": "executed", "result": result}

@app.websocket("/ws")
async def websocket_endpoint(websocket: WebSocket):
    await ws_manager.connect(websocket)
    try:
        while True:
            data = await websocket.receive_text()
            # Handle client-side messages if any
    except Exception as e:
        logger.error(f"WS Error: {e}")
        ws_manager.disconnect(websocket)
