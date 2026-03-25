export interface Ship {
    id: string;
    name: string;
    location: [number, number]; // [lat, lng]
    destination: [number, number];
    status: 'moving' | 'idle' | 'warning' | 'critical';
    cargo: string;
}

export interface AgentLog {
    agent: string;
    status: 'active' | 'success' | 'failed' | 'idle';
    message: string;
    timestamp: string;
    trace_id: string;
}

export interface SimulationOption {
    scenario_id: string;
    strategy_name: string;
    route_change: boolean;
    estimated_delay_hours: number;
    cost_increase: number;
    risk_score: number;
    final_score?: number;
    path_points?: Array<{ lat: number, lng: number }>;
}

export interface EventData {
    type: string;
    severity: string;
    description: string;
    location: { lat: number, lng: number };
}

export interface AppState {
    events: EventData[];
    agentLogs: AgentLog[];
    activeDecision: {
        id: string;
        options: SimulationOption[];
    } | null;
    ships: Ship[];
    addLog: (log: AgentLog) => void;
    setDecision: (decision: any) => void;
    addEvent: (event: EventData) => void;
    updateShips: (ships: Ship[]) => void;
}
