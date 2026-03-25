import asyncio
import aiohttp
import time
import random

API_URL = "http://localhost:8000"

async def trigger_event(session, i):
    payload = {
        "type": "STORM_ALERT", 
        "severity": "MEDIUM",
        "location": {"lat": random.uniform(-90, 90), "lng": random.uniform(-180, 180)},
        "description": f"Load test event {i}",
        "impacted_assets": [f"SHIP-{random.randint(100, 999)}"],
        "trace_id": f"load-test-{i}"
    }
    
    start = time.time()
    async with session.post(f"{API_URL}/events/trigger", json=payload) as resp:
        res = await resp.json()
        duration = time.time() - start
        return res, duration

async def main():
    print("Starting Load Test: 50 Concurrent Event Simulations...")
    
    async with aiohttp.ClientSession() as session:
        tasks = [trigger_event(session, i) for i in range(50)]
        results = await asyncio.gather(*tasks)
        
    print(f"Completed {len(results)} requests.")
    
    total_time = sum(r[1] for r in results)
    avg_time = total_time / len(results)
    print(f"Average Response Time (Trigger Ack): {avg_time:.4f}s")
    print("Note: Actual simulations run asynchronously in background workers.")

if __name__ == "__main__":
    # pip install aiohttp
    asyncio.run(main())
