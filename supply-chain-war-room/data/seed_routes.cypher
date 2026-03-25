CREATE (p1:Port {name: 'Singapore', location: point({latitude: 1.290270, longitude: 103.851959})})
CREATE (p2:Port {name: 'Rotterdam', location: point({latitude: 51.9225, longitude: 4.47917})})
CREATE (p3:Port {name: 'Shanghai', location: point({latitude: 31.2304, longitude: 121.4737})})
CREATE (p4:Port {name: 'Los Angeles', location: point({latitude: 33.74, longitude: -118.28})})

CREATE (p1)-[:ROUTE {distance: 8288, risk: 0.1}]->(p2)
CREATE (p3)-[:ROUTE {distance: 10500, risk: 0.2}]->(p4)
