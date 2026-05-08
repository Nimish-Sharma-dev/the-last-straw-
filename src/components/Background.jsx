import { useRef, useEffect } from 'react'
import { S } from '../store'

// Full-screen image layers — crossfade by act
const ACTS = [
  { act: 1, src: '/assets/act1_space.jpg' },
  { act: 2, src: '/assets/act2_bunker.jpg' },
  { act: 3, src: '/assets/act3_home.jpg' },
  { act: 4, src: '/assets/act4_apartment.jpg' },
]

export default function Background() {
  const refs = useRef([])

  useEffect(() => {
    let raf
    const tick = () => {
      refs.current.forEach((el, i) => {
        if (!el) return
        const isActive = S.act === ACTS[i].act
        el.style.opacity = isActive ? '1' : '0'
      })
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [])

  return (
    <div style={{ position: 'fixed', inset: 0, zIndex: 0 }}>
      {/* Pitch black base */}
      <div style={{ position: 'absolute', inset: 0, background: '#000' }} />

      {ACTS.map((a, i) => (
        <div
          key={a.act}
          ref={el => refs.current[i] = el}
          style={{
            position: 'absolute',
            inset: 0,
            backgroundImage: `url(${a.src})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundRepeat: 'no-repeat',
            opacity: 0,
            transition: 'opacity 1.2s ease',
          }}
        />
      ))}

      {/* Cinematic letterbox bars */}
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '6vh', background: '#000', zIndex: 2 }} />
      <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: '6vh', background: '#000', zIndex: 2 }} />

      {/* Overlay gradient for depth */}
      <div style={{
        position: 'absolute', inset: 0, zIndex: 1,
        background: 'linear-gradient(to bottom, rgba(0,0,0,0.6) 0%, rgba(0,0,0,0.1) 50%, rgba(0,0,0,0.7) 100%)',
      }} />
    </div>
  )
}
