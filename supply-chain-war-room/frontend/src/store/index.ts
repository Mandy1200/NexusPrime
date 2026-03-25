import { create } from 'zustand';
import { AppState, AgentLog, EventData, Ship, SimulationOption } from '../types';

export const useStore = create<AppState>((set) => ({
    events: [],
    agentLogs: [],
    activeDecision: null,
    ships: [
        { id: 'SHIP-101', name: 'Ever Given II', location: [1.29, 103.85], destination: [51.92, 4.47], status: 'moving', cargo: 'Electronics' },
        { id: 'SHIP-204', name: 'Maersk Liberty', location: [31.23, 121.47], destination: [33.74, -118.28], status: 'moving', cargo: 'Textiles' },
        // more mock ships can be added here or loaded dynamically
    ],
    addLog: (log: AgentLog) => set((state) => ({
        agentLogs: [log, ...state.agentLogs].slice(0, 50)
    })),
    setDecision: (decision) => set({ activeDecision: decision }),
    addEvent: (event: EventData) => set((state) => ({
        events: [event, ...state.events]
    })),
    updateShips: (newShips: Ship[]) => set({ ships: newShips }),
}));
