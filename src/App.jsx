import { useEffect, useRef, useState } from 'react'
import { Canvas } from '@react-three/fiber'
import { ScrollControls } from '@react-three/drei'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { AudioEngine } from './audio/AudioEngine'
import Experience from './components/Experience'
import Overlays from './components/Overlays'
import { S } from './store'

gsap.registerPlugin(ScrollTrigger)
const audio = new AudioEngine()

export default function App() {
  const containerRef = useRef()
  const [redFlash, setRedFlash] = useState(false)
  const [phoneClicked, setPhoneClicked] = useState(false)
  const [activeAct, setActiveAct] = useState(1)
  const [controls, setControls] = useState({
    jitterIntensity: 1.0,
    bloomIntensity: 1.5,
  })

  useEffect(() => {
    // Force document height for 500vh scroll
    document.body.style.height = '500vh'
    
    // Sync React state with store for UI updates and audio
    let raf
    const sync = () => {
      if (S.act !== activeAct) {
        setActiveAct(S.act)
        S.damping = S.act === 3 ? 3.0 : 0.4
      }
      audio.update(S.scroll, S.act)
      raf = requestAnimationFrame(sync)
    }
    raf = requestAnimationFrame(sync)
    return () => cancelAnimationFrame(raf)
  }, [activeAct])

  const handleStart = () => {
    if (!audio.ready) audio.start()
  }

  const handleRedButton = () => {
    if (S.redButtonClicked) return
    S.redButtonClicked = true
    setRedFlash(true)

    const tl = gsap.timeline({
      onComplete: () => {
        setRedFlash(false)
      }
    })

    tl.to(controls, {
      bloomIntensity: 50,
      duration: 1.0,
      ease: 'power4.in',
      onUpdate: () => setControls({ ...controls })
    })

    tl.to('.red-flash', {
      opacity: 1,
      duration: 0.1,
      repeat: 10,
      yoyo: true,
    }, 0)
  }

  const handlePhoneCall = () => {
    if (S.phoneClicked) return
    S.phoneClicked = true
    setPhoneClicked(true)
    
    gsap.to(controls, {
      bloomIntensity: 0.1,
      duration: 2,
    })
  }

  return (
    <div ref={containerRef} className="relative w-full h-full" onClick={handleStart}>
      <div className="film-grain" />
      <div className="letterbox-top" />
      <div className="letterbox-bottom" />

      {/* R3F CANVAS */}
      <div className="fixed inset-0 w-full h-full z-0">
        <Canvas
          shadows
          camera={{ position: [0, 0, 10], fov: 35 }}
          gl={{ antialias: false }}
          dpr={[1, 2]}
        >
          <ScrollControls pages={5} damping={S.damping}>
            <Experience 
              controls={controls} 
              onButtonClick={handleRedButton} 
              onPhoneClick={handlePhoneCall} 
            />
          </ScrollControls>
        </Canvas>
      </div>

      <Overlays redButtonClicked={S.redButtonClicked} phoneClicked={phoneClicked} />

      <div className="fixed top-[10vh] left-[5vw] z-[100] font-cinematic text-[10px] text-white/30 pointer-events-none">
        ACT {activeAct} — {['', 'THE DESCENT', 'THE COMMANDER', 'THE REGRET', 'THE LAST STRAW'][activeAct]}
      </div>

      <div className="red-flash fixed inset-0 bg-red-600 opacity-0 pointer-events-none z-[1000]" />
    </div>
  )
}
