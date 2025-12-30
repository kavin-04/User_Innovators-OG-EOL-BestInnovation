import React, { useRef } from 'react';
import { useGLTF, useScroll } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';

export default function Avatar() {
  const group = useRef();
  const scroll = useScroll();
  const { scene } = useGLTF('/models/repEOL.glb');

  useFrame(() => {
    const currentScroll = scroll.offset;

    // Standard rotation and vertical movement logic
    group.current.rotation.y = -(currentScroll * Math.PI * 2);
    group.current.position.y = -currentScroll * 3; 
  });

  return (
    <group 
      ref={group} 
      // Move Z-position to 2.5 to bring it forward from the background
      position={[2, -1, 2.5]} 
      scale={3.5} 
    >
      <primitive object={scene} />
    </group>
  );
}