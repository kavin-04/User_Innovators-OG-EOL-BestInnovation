import React from 'react';

export default function NeonGraph({ score, position }) {
  const height = score / 10; // Normalized for 3D space
  
  return (
    <mesh position={position}>
      <boxGeometry args={[0.5, height, 0.5]} />
      <meshStandardMaterial 
        color="#A2FF00" 
        emissive="#A2FF00" 
        emissiveIntensity={4} 
        toneMapped={false} 
      />
    </mesh>
  );
}