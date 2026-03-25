#!/bin/bash

# Demo Script for Nexus Prime
echo "=========================================="
echo "   NEXUS PRIME - AUTONOMOUS WAR ROOM"
echo "=========================================="
echo ""
echo "[INFO] Ensuring Docker services are running..."

if [ -z "$(docker-compose ps -q)" ]; then
    echo "[WARN] Docker containers are not running. Starting them now..."
    docker-compose up -d --build
    echo "[INFO] Waiting for services to stabilize (10s)..."
    sleep 10
else
    echo "[INFO] Services appear to be running."
fi

echo ""
echo "[STEP 1] Triggering 'Typhoon Phanfone' Event..."
echo "Sending webhook to backend..."

curl -X POST http://localhost:8000/events/trigger \
     -H "Content-Type: application/json" \
     -d '{
        "type": "TYPHOON_ALERT",
        "severity": "CRITICAL",
        "location": {"lat": 15.0, "lng": 115.0},
        "description": "Typhoon Phanfone intensifying violently. Wind speeds > 180km/h.",
        "impacted_assets": ["SHIP-101", "SHIP-204"]
     }'

echo ""
echo "[SUCCESS] Event Triggered!"
echo "Check the frontend [http://localhost:5173] to see agents in action."
echo ""
