# Autonomous Supply-Chain War Room - Architecture

## High-Level Architecture

```ascii
                                   +------------------+
                                   |   User / Admin   |
                                   +--------+---------+
                                            |
                                     (HTTPS / WSS)
                                            |
                                   +--------v---------+
                                   |  Load Balancer   |
                                   +--------+---------+
                                            |
    +---------------------------------------+---------------------------------------+
    |                                       |                                       |
+---v------------------+         +----------v-----------+            +--------------v-------------+
|    Frontend (React)  |  <----> |   API Gateway / BE   | <--------> |  Simulation Workers (Celery)|
|  - Three.js Globe    |         |  (FastAPI + Python)  |            |  (SimPy + Scorer Agents)   |
|  - Agent Panel       |         +----------+-----------+            +--------------+-------------+
|  - Real-time Stream  |                    |                                       |
+----------------------+                    |                                       |
                                   +--------v-----------+                           |
                                   |    Agent Orchest.  |                           |
                                   |    (LangGraph)     | --------------------------+
                                   +--------+-----------+
                                            |
                                            |
          +------------------+--------------+------------------+
          |                  |                                 |
+---------v--------+   +-----v-------+                 +-------v---------+
|   PostgreSQL     |   |    Neo4j    |                 |      Redis      |
| (Events, Audit)  |   | (Routes)    |                 | (Queues, PubSub)|
+------------------+   +-------------+                 +-----------------+
```

## Folder Structure

```
supply-chain-war-room/
├── backend/
│   ├── app/
│   │   ├── __init__.py
│   │   ├── main.py             # FastAPI entrypoint
│   │   ├── config.py           # Configuration
│   │   ├── models/             # Pydantic & DB models
│   │   ├── agents/             # LangGraph Agents
│   │   │   ├── monitor.py
│   │   │   ├── strategist.py
│   │   │   ├── simulation.py
│   │   │   ├── scorer.py
│   │   │   └── execution.py
│   │   ├── simulation/         # SimPy Logic
│   │   │   ├── engine.py
│   │   │   └── scenarios.py
│   │   ├── streaming/          # WebSocket handlers
│   │   │   └── server.py
│   │   └── utils/
│   ├── tests/
│   ├── Dockerfile
│   ├── requirements.txt
│   └── run.sh
├── frontend/                   # React + Vite app (To be initialized)
├── data/
│   ├── seed_routes.cypher      # Neo4j seed data
│   └── seed_events.sql         # Postgres seed data
├── k8s/                        # Kubernetes manifests
│   ├── deployment.yaml
│   └── service.yaml
├── docker-compose.yml
└── README.md
```
