import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { S } from '../store'
import Model from './Model'

export default function ActTwo({ onButtonClick }) {
  const groupRef  = useRef()

  useFrame((state) => {
    if (!groupRef.current) return
    const y = state.camera.position.y
    groupRef.current.visible = y < -25 && y > -175
  })

  return (
    <group ref={groupRef}>
      {/* COMMANDER Model */}
      <group position={[0, 0, -2]}>
        <Model
          url="/assets/character.glb"
          scale={2.2}
          onError={(e) => console.error("Act 2 Commander Load Error:", e)}
          fallback={
            <mesh>
              <sphereGeometry args={[1.2, 32, 32]} />
              <meshStandardMaterial color="#1a2a1a" roughness={0.5} />
            </mesh>
          }
        />
      </group>

      {/* BIG RED BUTTON */}
      <mesh 
        position={[3, 1, 0]} 
        onClick={onButtonClick}
        onPointerOver={() => { document.body.style.cursor = 'pointer' }}
        onPointerOut={() =>  { document.body.style.cursor = 'default' }}
      >
        <sphereGeometry args={[0.5, 32, 32]} />
        <meshStandardMaterial color="#ff0000" emissive="#ff0000" emissiveIntensity={1} />
      </mesh>

      {/* Monitor screens */}
      {[-1.8, 0, 1.8].map((x, i) => (
        <mesh key={i} position={[x, 2.2, -0.8]}>
          <boxGeometry args={[1.2, 0.8, 0.1]} />
          <meshStandardMaterial color="#000" emissive={i === 1 ? "#0088ff" : "#00ff44"} emissiveIntensity={0.8} />
        </mesh>
      ))}

      <pointLight position={[0, 8, 0]} intensity={5} color="#ffaa44" distance={30} />
    </group>
  )
}
