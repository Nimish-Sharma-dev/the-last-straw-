import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { useScroll } from '@react-three/drei'
import * as THREE from 'three'
import { easing } from 'maath'
import { S, getAct } from '../store'

export default function CameraRig({ jitterIntensity = 1.0 }) {
  const scroll = useScroll()
  const targetPos = useRef(new THREE.Vector3())
  const targetLook = useRef(new THREE.Vector3())
  const currentLook = useRef(new THREE.Vector3())

  useFrame((state, delta) => {
    const p = scroll.offset
    S.scroll = p
    S.act = getAct(p)

    // ─── CAMERA POSITION (Direct Mapping 0 to -400) ──────────
    // scrollProgress (p) mapped to camera Y (-400)
    const targetY = -p * 400
    state.camera.position.y = targetY

    // X and Z are smoothed for cinematic movement
    let targetX = 0
    let targetZ = 10 

    if (S.act === 1) {
      targetZ = 60
    } else if (S.act === 3) {
      targetX = THREE.MathUtils.lerp(0, 5, (p - 0.5) / 0.25)
    }

    targetPos.current.set(targetX, targetY, targetZ)
    easing.damp(state.camera.position, 'x', targetX, 0.4, delta)
    easing.damp(state.camera.position, 'z', targetZ, 0.4, delta)

    // ─── CAMERA LOOKAT & WHIP PAN ───────────────────────────────
    const defaultLook = new THREE.Vector3(0, targetY - 5, -50)
    
    if (p >= 0.25 && p < 0.27) {
      // 180-degree whip pan at 25% scroll
      const whipProgress = (p - 0.25) / 0.02
      const angle = whipProgress * Math.PI
      targetLook.current.set(
        Math.sin(angle) * 50,
        targetY,
        Math.cos(angle) * -50
      )
    } else if (p >= 0.27) {
      // Looking behind after whip pan
      targetLook.current.set(0, targetY, 100)
    } else {
      targetLook.current.copy(defaultLook)
    }

    easing.damp3(currentLook.current, targetLook.current, 0.2, delta)
    state.camera.lookAt(currentLook.current)

    // ─── SHAKE & JITTER ──────────────────────────────────────────
    if (S.act === 1) {
      const time = state.clock.elapsedTime
      // Handheld jitter: layered sine noise
      const jitterX = (Math.sin(time * 2.5) * 0.02 + Math.sin(time * 5.7) * 0.01) * jitterIntensity
      const jitterY = (Math.cos(time * 2.1) * 0.02 + Math.cos(time * 6.3) * 0.01) * jitterIntensity
      
      // Atmospheric re-entry: more intense high-frequency shake
      const reEntryX = (Math.sin(time * 35) * 0.05 + Math.sin(time * 50) * 0.02) * jitterIntensity
      const reEntryY = (Math.cos(time * 38) * 0.05 + Math.cos(time * 48) * 0.02) * jitterIntensity
      
      state.camera.rotation.x += reEntryX + jitterX
      state.camera.rotation.y += reEntryY + jitterY
    }
  })

  return null
}
