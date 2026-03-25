import { useRef, useEffect } from 'react';
import { useStore } from '../../store';

// This is a singleton hook that manages the websocket connection
export const useWebSocket = () => {
    const addLog = useStore(state => state.addLog);
    const setDecision = useStore(state => state.setDecision);
    const addEvent = useStore(state => state.addEvent);
    const wsRef = useRef<WebSocket | null>(null);
    const retryTimeout = useRef<any>(null);

    const connect = () => {
        // Only valid for local dev in this demo
        const WS_URL = "ws://localhost:8000/ws";

        const ws = new WebSocket(WS_URL);
        wsRef.current = ws;

        ws.onopen = () => {
            console.log("Connected to Nexus Prime Core.");
            addLog({
                agent: 'SYSTEM',
                status: 'success',
                message: 'Uplink established. Listening for telemetry...',
                timestamp: new Date().toISOString(),
                trace_id: 'sys-init'
            });
        };

        ws.onmessage = (event) => {
            try {
                const payload = JSON.parse(event.data);

                if (payload.type === 'agent_update') {
                    addLog({
                        agent: payload.agent,
                        status: payload.status,
                        message: payload.message,
                        timestamp: new Date().toISOString(),
                        trace_id: payload.trace_id
                    });
                } else if (payload.type === 'alert') {
                    addEvent(payload.data);
                } else if (payload.type === 'proposal') {
                    setDecision(payload.data);
                } else if (payload.type === 'simulation_result') {
                    // Optional: Visualize phantom routes on globe
                    // Not fully implemented in this MVP block, but data is here
                }

            } catch (e) {
                console.error("WS Parse Error", e);
            }
        };

        ws.onclose = () => {
            console.log("Disconnected. Retrying...");
            wsRef.current = null;
            retryTimeout.current = setTimeout(connect, 3000);
        };

        ws.onerror = (err) => {
            console.error("WS Error", err);
            ws.close();
        };
    };

    useEffect(() => {
        connect();
        return () => {
            if (wsRef.current) wsRef.current.close();
            if (retryTimeout.current) clearTimeout(retryTimeout.current);
        };
    }, []);
};
