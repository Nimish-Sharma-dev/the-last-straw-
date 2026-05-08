import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import { useGLTF } from '@react-three/drei'
import * as THREE from 'three'
import { S, expEase } from '../store'

function Model({ url, fallback, ...props }) {
  try {
    const { scene } = useGLTF(url)
    return <primitive object={scene} {...props} />
  } catch (e) {
    return fallback
  }
}

function Stars({ count = 1200 }) {
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      arr[i * 3]     = (Math.random() - 0.5) * 400
      arr[i * 3 + 1] = (Math.random() - 0.5) * 400
      arr[i * 3 + 2] = (Math.random() - 0.5) * 400
    }
    return arr
  }, [count])
  return (
    <points>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={count} array={positions} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial color="#ffffff" size={0.5} sizeAttenuation transparent opacity={0.8} />
    </points>
  )
}

export default function ActOne() {
  const groupRef   = useRef()
  const missileRef = useRef()
  const astronautRef = useRef()

  useFrame((state) => {
    if (!groupRef.current) return
    groupRef.current.visible = S.act === 1
  })

  return (
    <group ref={groupRef}>
      {/* Missile Model */}
      <group ref={missileRef} position={[0, 1, -5]}>
        <Model
          url="/assets/missile.glb"
          scale={[10, 10, 10]}
          onError={(e) => {
            console.error("Act 1 Missile Load Error:", e)
          }}
          fallback={
            <mesh>
              <sphereGeometry args={[4, 32, 32]} />
              <meshStandardMaterial color="#b0b8c0" metalness={0.9} roughness={0.1} emissive="orange" emissiveIntensity={1} />
            </mesh>
          }
        />
        <pointLight position={[0, 0, 5]} intensity={20} color="#ff6600" distance={100} />
      </group>

      {/* Astronaut Model */}
      <group ref={astronautRef} position={[2, -1, 0]}>
        <Model
          url="/assets/astronaut.glb"
          scale={[2, 2, 2]}
          onError={(e) => {
            console.error("Act 1 Astronaut Load Error:", e)
          }}
          fallback={
            <mesh>
              <sphereGeometry args={[1, 16, 16]} />
              <meshStandardMaterial color="white" roughness={0.4} />
            </mesh>
          }
        />
      </group>

      <ambientLight intensity={0.2} color="#223366" />
      <directionalLight position={[10, 20, 10]} intensity={0.8} color="#ffffff" />
    </group>
  )
}
