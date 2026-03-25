import React, { useState } from 'react';
import { GlobeView } from './components/globe/GlobeView';
import { AgentPanel } from './components/agents/AgentPanel';
import { SimulationDeck } from './components/simulation/SimulationDeck';
import { useWebSocket } from './services/websocket';
import { Zap, ShieldCheck, Menu } from 'lucide-react';
import axios from 'axios';

function App() {
  // Initialize WebSocket listener
  useWebSocket();

  const [isDemoLoading, setIsDemoLoading] = useState(false);

  const handleTriggerDemo = async () => {
    setIsDemoLoading(true);
    try {
      await axios.post('http://localhost:8000/events/trigger', {
        type: 'TYPHOON_ALERT',
        severity: 'HIGH',
        location: { lat: 15.0, lng: 115.0 }, // South China Sea
        description: 'Typhoon Phanfone intensifying. Projected path intersects shipping lanes.',
        impacted_assets: ['SHIP-101', 'SHIP-204'],
        timestamp: new Date().toISOString()
      });
    } catch (e) {
      console.error("Failed to trigger demo", e);
    } finally {
      setIsDemoLoading(false);
    }
  };

  return (
    <div className="flex h-screen w-screen bg-background overflow-hidden text-gray-200 selection:bg-primary/30">
      {/* Navigation / Header */}
      <div className="absolute top-0 left-0 w-full h-16 pointer-events-none z-50 flex items-center justify-between px-6 bg-gradient-to-b from-black/80 to-transparent">
        <div className="flex items-center gap-3 pointer-events-auto">
          <div className="w-8 h-8 rounded bg-primary flex items-center justify-center text-white font-bold shadow-[0_0_15px_rgba(59,130,246,0.5)]">
            N
          </div>
          <h1 className="text-xl font-bold tracking-widest text-white">NEXUS PRIME</h1>
        </div>

        <div className="flex items-center gap-4 pointer-events-auto">
          <button
            onClick={handleTriggerDemo}
            disabled={isDemoLoading}
            className="px-4 py-1.5 bg-red-600 hover:bg-red-500 text-white text-xs font-bold rounded flex items-center gap-2 transition-all shadow-lg shadow-red-900/50"
          >
            <Zap size={14} />
            {isDemoLoading ? 'INITIATING...' : 'TRIGGER TYPHOON'}
          </button>
          <div className="h-4 w-[1px] bg-white/20 mx-2" />
          <div className="flex items-center gap-2 text-xs text-green-400">
            <ShieldCheck size={14} />
            SYSTEM SECURE
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 relative">
        <GlobeView />
        <SimulationDeck />
      </div>

      {/* Right Sidebar: Agent Panel */}
      <div className="relative z-40 shadow-2xl">
        <AgentPanel />
      </div>
    </div>
  );
}

export default App;
