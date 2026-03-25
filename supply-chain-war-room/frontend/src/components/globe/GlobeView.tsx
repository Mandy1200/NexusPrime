import { useRef, useEffect } from 'react';
import * as THREE from 'three';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Html } from '@react-three/drei';
import { useStore } from '../../store';

const GlobeMesh = () => {
    const earthRef = useRef<THREE.Mesh>(null);

    useFrame(({ clock }) => {
        if (earthRef.current) {
            earthRef.current.rotation.y = clock.getElapsedTime() * 0.05;
        }
    });

    return (
        <mesh ref={earthRef}>
            <sphereGeometry args={[2, 64, 64]} />
            <meshStandardMaterial
                color="#1e293b"
                wireframe={false}
                roughness={0.7}
                metalness={0.1}
            />
            {/* Grid overlay for tech look */}
            <mesh scale={[1.001, 1.001, 1.001]}>
                <sphereGeometry args={[2, 32, 32]} />
                <meshBasicMaterial color="#334155" wireframe={true} transparent opacity={0.3} />
            </mesh>
        </mesh>
    );
};

const ShipMarker = ({ position, name, status }) => {
    const color = status === 'warning' ? 'orange' : status === 'critical' ? 'red' : '#3b82f6';

    // Convert lat/lng to Vector3 on sphere
    const lat = position[0];
    const lng = position[1];
    const phi = (90 - lat) * (Math.PI / 180);
    const theta = (lng + 180) * (Math.PI / 180);
    const x = -(2.05 * Math.sin(phi) * Math.cos(theta));
    const z = (2.05 * Math.sin(phi) * Math.sin(theta));
    const y = (2.05 * Math.cos(phi));

    return (
        <mesh position={[x, y, z]}>
            <sphereGeometry args={[0.03, 16, 16]} />
            <meshBasicMaterial color={color} />
            <Html distanceFactor={10}>
                <div className="bg-black/80 text-xs text-white px-2 py-1 rounded border border-gray-700 whitespace-nowrap">
                    {name}
                </div>
            </Html>
        </mesh>
    );
};

export const GlobeView = () => {
    const ships = useStore(state => state.ships);
    const events = useStore(state => state.events);

    return (
        <div className="w-full h-full relative bg-gray-950">
            <Canvas camera={{ position: [0, 0, 6], fov: 45 }}>
                <ambientLight intensity={0.5} />
                <pointLight position={[10, 10, 10]} intensity={1} />
                <GlobeMesh />
                <OrbitControls enableZoom={true} enablePan={true} autoRotate={false} />

                {ships.map(ship => (
                    <ShipMarker
                        key={ship.id}
                        position={ship.location}
                        name={ship.name}
                        status={ship.status}
                    />
                ))}
            </Canvas>

            {/* Overlay UI for Events */}
            {events.length > 0 && (
                <div className="absolute top-4 left-4 bg-red-900/80 border border-red-500 p-4 rounded-lg max-w-sm backdrop-blur-sm animate-pulse-slow">
                    <h3 className="font-bold text-white flex items-center gap-2">
                        ⚠ ACTIVE THREAT: {events[0].type}
                    </h3>
                    <p className="text-sm text-gray-200 mt-1">{events[0].description}</p>
                    <p className="text-xs text-gray-400 mt-2">
                        Coords: {events[0].location.lat.toFixed(2)}, {events[0].location.lng.toFixed(2)}
                    </p>
                </div>
            )}
        </div>
    );
};
