import { Suspense, useRef } from 'react'
import { useThree, useFrame, useLoader } from '@react-three/fiber'
import { Preload, Environment, useTexture, useScroll, ContactShadows, Html } from '@react-three/drei'
import { EffectComposer, Bloom, Vignette } from '@react-three/postprocessing'
import * as THREE from 'three'
import CameraRig from './CameraRig'
import ActOne from './ActOne'
import ActTwo from './ActTwo'
import ActThree from './ActThree'
import ActFour from './ActFour'
import { S } from '../store'

function Loader() {
  return (
    <Html center>
      <div className="font-cinematic text-white text-xl tracking-[0.5em] animate-pulse">
        LOADING CINEMATIC...
      </div>
    </Html>
  )
}

function Backgrounds() {
  const { viewport } = useThree()
  const scroll = useScroll()
  
  const textures = useTexture([
    '/assets/act1_space.jpg',
    '/assets/act2_bunker.jpg',
    '/assets/act3_home.jpg',
    '/assets/act4_apartment.jpg'
  ])

  const sphereRef = useRef()
  const bg2Ref = useRef()
  const bg3Ref = useRef()
  const bg4Ref = useRef()

  useFrame((state) => {
    const y = state.camera.position.y
    
    // Act 1 Sphere: Fades out as we descend to Act 2
    if (sphereRef.current) sphereRef.current.material.opacity = THREE.MathUtils.smoothstep(y, -50, 0)
    
    // Background Planes based on camera Y position
    // Act 2: peak at -100
    if (bg2Ref.current) {
      const opacity = THREE.MathUtils.smoothstep(y, -50, -75) * THREE.MathUtils.smoothstep(y, -150, -125)
      bg2Ref.current.material.opacity = opacity
    }
    // Act 3: peak at -200
    if (bg3Ref.current) {
      const opacity = THREE.MathUtils.smoothstep(y, -150, -175) * THREE.MathUtils.smoothstep(y, -250, -225)
      bg3Ref.current.material.opacity = opacity
    }
    // Act 4: peak at -300
    if (bg4Ref.current) {
      const opacity = THREE.MathUtils.smoothstep(y, -250, -275) * THREE.MathUtils.smoothstep(y, -400, -375)
      bg4Ref.current.material.opacity = opacity
    }
  })

  return (
    <group>
      {/* Act 1 Skybox Sphere */}
      <mesh ref={sphereRef} scale={1000} position={[0, 0, 0]}>
        <sphereGeometry args={[1, 64, 64]} />
        <meshBasicMaterial map={textures[0]} side={THREE.BackSide} transparent />
      </mesh>

      {/* Act 2-4 Background Planes */}
      <mesh ref={bg2Ref} position={[0, -100, -20]} scale={[viewport.width * 5, viewport.height * 5, 1]}>
        <planeGeometry />
        <meshBasicMaterial map={textures[1]} transparent depthWrite={false} />
      </mesh>
      <mesh ref={bg3Ref} position={[0, -200, -20]} scale={[viewport.width * 5, viewport.height * 5, 1]}>
        <planeGeometry />
        <meshBasicMaterial map={textures[2]} transparent depthWrite={false} />
      </mesh>
      <mesh ref={bg4Ref} position={[0, -300, -20]} scale={[viewport.width * 5, viewport.height * 5, 1]}>
        <planeGeometry />
        <meshBasicMaterial map={textures[3]} transparent depthWrite={false} />
      </mesh>
    </group>
  )
}

export default function Experience({ controls, onButtonClick, onPhoneClick }) {
  const { jitterIntensity, bloomIntensity } = controls
  return (
    <>
      <CameraRig jitterIntensity={jitterIntensity} />

      <Suspense fallback={<Loader />}>
        <Backgrounds />
        
        <ActOne />
        
        <group position={[0, -100, 0]}>
          <ActTwo onButtonClick={onButtonClick} />
        </group>

        <group position={[0, -200, 0]}>
          <ActThree onButtonClick={onButtonClick} />
        </group>

        <group position={[0, -300, 0]}>
          <ActFour onPhoneClick={onPhoneClick} />
        </group>

        <Environment preset="night" />
        <ContactShadows opacity={0.4} scale={20} blur={2.4} far={10} />
        <Preload all />
      </Suspense>

      <EffectComposer>
        <Bloom
          intensity={1.2}
          luminanceThreshold={0.1}
          luminanceSmoothing={0.9}
          mipmapBlur
        />
        <Vignette eskil={false} offset={0.1} darkness={1.1} />
      </EffectComposer>
    </>
  )
}
