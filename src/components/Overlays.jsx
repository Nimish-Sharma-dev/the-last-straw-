import { useState, useEffect, useRef } from 'react'
import { S } from '../store'

// ─── Act 1 overlay text ─────────────────────────────────────
function Act1Text() {
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    let raf
    const t = () => { setVisible(S.act === 1 && S.scroll > 0.05); raf = requestAnimationFrame(t) }
    raf = requestAnimationFrame(t)
    return () => cancelAnimationFrame(raf)
  }, [])
  return (
    <div className="act-text fixed inset-0 flex items-end justify-start p-[10vh] pointer-events-none" style={{ opacity: visible ? 1 : 0, transition: 'opacity 1s ease' }}>
      <div className="font-cinematic text-white/70 text-lg leading-relaxed">
        "Entry confirmed...<br />but I'm not the only thing falling."
      </div>
    </div>
  )
}

// ─── Act 2 Comic Panels ─────────────────────────────────────
const PANELS = [
  { bg: 'rgba(8,12,20,0.9)', border: '#00ffcc', text: "Commander's hand\nhovers over the glass.", label: 'ZERO HOUR' },
  { bg: 'rgba(20,8,8,0.9)',  border: '#ff4422', text: '"Sir, the coordinates\nare LIVE."', label: 'FRANTIC' },
  { bg: 'rgba(8,8,8,0.95)',   border: '#ffcc00', text: 'A face carved\nfrom stone. No mercy.', label: 'HARDENED' },
]

function ComicPanels() {
  const [active, setActive] = useState(false)
  useEffect(() => {
    let raf
    const t = () => { setActive(S.act === 2); raf = requestAnimationFrame(t) }
    raf = requestAnimationFrame(t)
    return () => cancelAnimationFrame(raf)
  }, [])

  return (
    <div className="fixed inset-0 pointer-events-none z-50 flex items-center justify-center gap-8 px-12">
      {PANELS.map((p, i) => (
        <div key={i} 
          className="flex-1 h-[60vh] transition-all duration-1000 ease-out flex flex-col justify-end p-8"
          style={{ 
            background: p.bg, 
            borderLeft: `6px solid ${p.border}`,
            transform: active ? 'translateY(0) skewX(-10deg)' : 'translateY(100vh) skewX(-10deg)',
            transitionDelay: `${i * 0.15}s`,
            clipPath: 'polygon(10% 0%, 100% 0%, 90% 100%, 0% 100%)',
          }}>
          <div className="font-cinematic text-[0.7rem] tracking-[0.5em] mb-2" style={{ color: p.border }}>{p.label}</div>
          <div className="text-white font-cinematic text-lg leading-tight uppercase italic">{p.text}</div>
        </div>
      ))}
    </div>
  )
}

// ─── Act 3 One-Liner ─────────────────────────────────────────
function Act3OneLiner() {
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    let raf
    const t = () => { setVisible(S.act === 3 && S.scroll > 0.6); raf = requestAnimationFrame(t) }
    raf = requestAnimationFrame(t)
    return () => cancelAnimationFrame(raf)
  }, [])
  return (
    <div className="fixed inset-0 flex items-center justify-center pointer-events-none" style={{ opacity: visible ? 1 : 0, transition: 'opacity 1.5s ease' }}>
      <div className="font-cinematic text-white text-center max-w-2xl px-8 italic tracking-widest text-xl uv-glow">
        "I didn't design a deterrent...<br />I designed an extinction."
      </div>
    </div>
  )
}

// ─── Title Drop (Act 4 ending) ──────────────────────────────
function TitleDrop({ visible }) {
  return (
    <div className="fixed inset-0 flex flex-col items-center justify-center bg-black transition-opacity duration-1000 z-[2000]" style={{ opacity: visible ? 1 : 0, pointerEvents: visible ? 'all' : 'none' }}>
      <h1 className="font-cinematic text-white text-6xl text-center leading-none mb-12 tracking-[0.5em]">CRYOS V<br/><span className="text-red-600">FINAL DAY</span></h1>
      <button className="px-12 py-4 border border-white text-white font-cinematic tracking-[0.2em] hover:bg-white hover:text-black transition-colors">
        SIGN UP FOR ALPHA
      </button>
    </div>
  )
}

export default function Overlays({ redButtonClicked, phoneClicked }) {
  return (
    <>
      <Act1Text />
      <ComicPanels />
      <Act3OneLiner />
      <TitleDrop visible={phoneClicked} />
    </>
  )
}
