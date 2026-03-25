# Nexus Prime - Autonomous Supply Chain War Room

This is a production-grade prototype of an autonomous decision platform for global supply chains.
It integrates 3D visualization, Agentic AI (LangGraph), Parallel Simulations (SimPy), and Real-time Streaming.

## 🚀 Quick Start (Local Dev)

The easiest way to run the entire stack is with Docker Compose.

### Prerequisites
- Docker & Docker Compose
- Node.js 20+ (for local frontend dev if desired)

### Steps

1.  **Build and Start Services**
    ```bash
    docker-compose up --build
    ```
    This spins up:
    - Backend API (FastAPI) on `http://localhost:8000`
    - Frontend (Vite/React) on `http://localhost:5173`
    - Redis, Postgres, Neo4j

2.  **Access the War Room**
    Open `http://localhost:5173` in your browser.

3.  **Trigger a Simulation (Demo Mode)**
    - Click the **"TRIGGER TYPHOON"** button in the top right corner.
    - Watch the **Agent Neural Stream** (Right Panel) as agents react.
    - Wait for the **Simulation Deck** to appear at the bottom.
    - Analyze the options and click **"AUTHORIZE ACTION"** on the recommended strategy.

## 🏗 Architecture

- **Frontend**: React + TypeScript + Three.js (R3F) + Tailwind + Zustand
- **Backend**: Python + FastAPI
- **Agent Orchestration**: Hand-coded Multi-Agent System (Monitor -> Strategist -> Simulation -> Scorer -> Executor)
- **Simulation**: SimPy-based logic for estimating route delays and costs
- **Persistence**: Redis (Events), Postgres (Audit), Neo4j (Graph)

## 🧪 Testing

To run backend tests (requires local python env):

```bash
cd backend
pip install -r requirements.txt
pytest
```

## ☸️ Kubernetes Deployment

Manifests are located in `k8s/`.
```bash
kubectl apply -f k8s/
```
