import pytest
from app.simulation.engine import RouteSimulator

def test_engine_reroute_logic():
    engine = RouteSimulator()
    # Test Reroute Strategy
    strategy = {
        "id": "test_1",
        "name": "Test Reroute",
        "action": "reroute",
        "params": {"via": "Cape"}
    }
    
    result = engine.run_scenario("SHIP-TEST", strategy)
    
    assert result["ship_id"] == "SHIP-TEST"
    assert result["route_change"] is True
    assert result["cost_increase"] > 0
    assert result["estimated_delay_hours"] > 0
    assert "reroute" in result["strategy_name"].lower()

def test_engine_hold_logic():
    engine = RouteSimulator()
    # Test Hold Strategy
    strategy = {
        "id": "test_2",
        "name": "Test Hold",
        "action": "hold",
        "params": {"duration_hours": 10}
    }
    
    result = engine.run_scenario("SHIP-TEST", strategy)
    
    assert result["route_change"] is False
    assert result["estimated_delay_hours"] == 10
    # Cost should be approx 10 * 100 = 1000
    assert result["cost_increase"] >= 1000

