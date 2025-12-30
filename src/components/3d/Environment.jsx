import React, { useRef } from 'react';
import { useScroll } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';

export default function EnvironmentObjects() {
  const group = useRef();
  const scroll = useScroll();

  useFrame(() => {
    const currentScroll = scroll.offset;

    // PARALLAX LOGIC: 
    // Move the background objects at 0.5x the speed of the main scroll.
    // This makes the geometry feel like it's far behind Mr. EOL.
    group.current.position.y = -currentScroll * 1.5; 
    
    // Slow rotation to add a sense of "drifting" in space
    group.current.rotation.y = currentScroll * 0.5;
  });

  return (
    <group ref={group} position={[0, 0, -5]}> {/* Positioned deep in the background */}
      {/* Your existing geometric wireframes/objects go here */}
      <mesh position={[-4, 2, 0]}>
        <icosahedronGeometry args={[1, 1]} />
        <meshBasicMaterial color="#FFB800" wireframe opacity={0.1} transparent />
      </mesh>
      
      <mesh position={[5, -3, -2]}>
        <dodecahedronGeometry args={[1.5, 0]} />
        <meshBasicMaterial color="#A2FF00" wireframe opacity={0.1} transparent />
      </mesh>
    </group>
  );
}