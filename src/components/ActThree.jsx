import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { S } from '../store'
import Model from './Model'

export default function ActThree({ onButtonClick }) {
  const groupRef     = useRef()
  const lightRef = useRef()

  useFrame((state) => {
    if (!groupRef.current) return
    const y = state.camera.position.y
    groupRef.current.visible = y < -150 && y > -250
  })

  return (
    <group ref={groupRef}>
      {/* SCIENTIST Model */}
      <group position={[0, 0, -1]}>
        <Model
          url="/assets/character.glb"
          scale={2.0}
          onError={(e) => console.error("Act 3 Scientist Load Error:", e)}
          fallback={
            <mesh>
              <sphereGeometry args={[1, 32, 32]} />
              <meshStandardMaterial color="#2a3a4a" />
            </mesh>
          }
        />
        
        {/* CONFIDENTIAL folder with UV neon glow */}
        <group position={[0, 1.2, 0.5]}>
          <mesh>
            <boxGeometry args={[0.6, 0.05, 0.4]} />
            <meshStandardMaterial color="#444" roughness={0.1} metalness={0.8} />
          </mesh>
          
          {/* UV Neon Text Glow */}
          <mesh position={[0, 0.03, 0]} rotation={[-Math.PI / 2, 0, 0]}>
            <planeGeometry args={[0.5, 0.3]} />
            <meshStandardMaterial 
              color="#000" 
              emissive="#00ffff" 
              emissiveIntensity={4} 
              transparent 
              opacity={0.8}
            />
          </mesh>

          {/* Spotlight on folder */}
          <spotLight 
            ref={lightRef} 
            position={[0, 5, 2]} 
            angle={0.2} 
            penumbra={1} 
            intensity={20} 
            color="#ffffff" 
            castShadow 
            target-position={[0, 0, 0]}
          />
        </group>
      </group>

      <ambientLight intensity={0.05} />
    </group>
  )
}
