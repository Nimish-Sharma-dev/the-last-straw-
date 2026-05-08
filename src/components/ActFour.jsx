import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { Html } from '@react-three/drei'
import { S } from '../store'
import Model from './Model'

export default function ActFour({ onPhoneClick }) {
  const groupRef = useRef()
  const lightRef = useRef()

  useFrame((state) => {
    if (!groupRef.current) return
    const y = state.camera.position.y
    groupRef.current.visible = y < -250 && y > -400
    
    // Lights-out logic
    if (S.phoneClicked && lightRef.current) {
      lightRef.current.intensity = THREE.MathUtils.lerp(lightRef.current.intensity, 0, 0.1)
    }
  })

  return (
    <group ref={groupRef}>
      {/* 3D Monitor Mesh (for fly-through) */}
      <mesh position={[0, 1.8, 12]}>
        <boxGeometry args={[4, 2.5, 0.2]} />
        <meshStandardMaterial color="#000" emissive="#0088ff" emissiveIntensity={S.phoneClicked ? 0 : 2} />
      </mesh>

      {/* FAMILY Model (Father + Daughter) */}
      <group position={[0, 0, 0]}>
        <Model
          url="/assets/family.glb"
          scale={2.1}
          onError={(e) => console.error("Act 4 Family Load Error:", e)}
          fallback={
            <mesh>
              <sphereGeometry args={[1, 32, 32]} />
              <meshStandardMaterial color="#3a2a1a" />
            </mesh>
          }
        />
      </group>

      {/* Burner Phone */}
      <group 
        position={[1.5, 1, 1]} 
        onClick={onPhoneClick}
        onPointerOver={() => { if(!S.phoneClicked) document.body.style.cursor = 'pointer' }}
        onPointerOut={() => { document.body.style.cursor = 'default' }}
      >
        <Model
          url="/assets/phone.glb"
          scale={0.5}
          onError={(e) => console.error("Act 4 Phone Load Error:", e)}
          fallback={
            <mesh>
              <boxGeometry args={[0.3, 0.05, 0.5]} />
              <meshStandardMaterial color="#000" metalness={0.8} roughness={0.2} emissive={S.phoneClicked ? "#000" : "#00ff44"} emissiveIntensity={1.5} />
            </mesh>
          }
        />
        <pointLight intensity={S.phoneClicked ? 0 : 2} color="#00ff44" distance={5} />
      </group>

      <pointLight ref={lightRef} position={[0, 5, 2]} intensity={5} color="#ffffff" distance={20} />
      <ambientLight intensity={0.1} />
    </group>
  )
}
