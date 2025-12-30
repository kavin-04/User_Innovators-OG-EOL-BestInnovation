import React, { useRef } from 'react';
import { useGLTF, Float, Text } from '@react-three/drei';

export default function Product({ name, score, position }) {
  // Use a generic cube if you haven't put a product .glb in yet
  return (
    <Float 
      speed={1.5} 
      rotationIntensity={1.5} 
      floatIntensity={2}
      position={position}
    >
      <mesh>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial 
          color="#A2FF00" 
          wireframe 
          emissive="#A2FF00" 
          emissiveIntensity={0.5}
        />
      </mesh>

      {/* Holographic Text Label for the Product */}
      <Text
        position={[0, -1, 0]}
        fontSize={0.2}
        color="#A2FF00"
        font="https://fonts.gstatic.com/s/orbitron/v25/yVGS7gz_kj9ydvWUT3B2X_c.ttf"
      >
        {`${name}\nEOL_SCORE: ${score}%`}
      </Text>
    </Float>
  );
}