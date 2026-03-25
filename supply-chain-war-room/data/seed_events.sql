CREATE TABLE events (
    id SERIAL PRIMARY KEY,
    type VARCHAR(50),
    severity VARCHAR(20),
    payload JSONB,
    created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE audits (
    id SERIAL PRIMARY KEY,
    decision_id VARCHAR(100),
    user_id VARCHAR(50),
    action_taken JSONB,
    timestamp TIMESTAMP DEFAULT NOW()
);
