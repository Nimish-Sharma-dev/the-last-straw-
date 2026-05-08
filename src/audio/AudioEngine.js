/**
 * AudioEngine — Web Audio API
 * Act 1: Muffled vacuum (lowpass white noise)
 * Act 2: Alarm beeps
 * Act 3: Ticking clock
 * Act 4: Silence / dial tone
 */
export class AudioEngine {
  constructor() {
    this.ctx = null
    this.masterGain = null
    this.started = false

    // nodes
    this._noiseSource = null
    this._noiseGain = null
    this._noiseFilter = null

    this._alarmOsc = null
    this._alarmGain = null
    this._alarmInterval = null

    this._tickGain = null
    this._tickInterval = null

    this._dialOsc = null
    this._dialGain = null

    this._currentAct = 0
  }

  start() {
    if (this.started) return
    this.started = true
    this.ctx = new (window.AudioContext || window.webkitAudioContext)()
    this.masterGain = this.ctx.createGain()
    this.masterGain.gain.value = 0.6
    this.masterGain.connect(this.ctx.destination)
    this._buildNoise()
    this._buildDial()
  }

  // ── White noise (vacuum wind) ──────────────────────────────
  _buildNoise() {
    const ctx = this.ctx
    const buf = ctx.createBuffer(1, ctx.sampleRate * 3, ctx.sampleRate)
    const d = buf.getChannelData(0)
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1

    const src = ctx.createBufferSource()
    src.buffer = buf; src.loop = true

    const filter = ctx.createBiquadFilter()
    filter.type = 'lowpass'
    filter.frequency.value = 300

    const gain = ctx.createGain()
    gain.gain.value = 0

    src.connect(filter).connect(gain).connect(this.masterGain)
    src.start()
    this._noiseSource = src
    this._noiseGain = gain
    this._noiseFilter = filter
  }

  // ── Alarm beep ─────────────────────────────────────────────
  _triggerBeep() {
    if (!this.ctx) return
    const osc = this.ctx.createOscillator()
    const gain = this.ctx.createGain()
    osc.type = 'square'
    osc.frequency.value = 880
    gain.gain.setValueAtTime(0.25, this.ctx.currentTime)
    gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.18)
    osc.connect(gain).connect(this.masterGain)
    osc.start()
    osc.stop(this.ctx.currentTime + 0.2)
  }

  // ── Tick ───────────────────────────────────────────────────
  _triggerTick() {
    if (!this.ctx) return
    const buf = this.ctx.createBuffer(1, this.ctx.sampleRate * 0.03, this.ctx.sampleRate)
    const d = buf.getChannelData(0)
    for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * Math.exp(-i / 400)
    const src = this.ctx.createBufferSource()
    src.buffer = buf
    const gain = this.ctx.createGain()
    gain.gain.value = 0.4
    src.connect(gain).connect(this.masterGain)
    src.start()
  }

  // ── Dial tone ──────────────────────────────────────────────
  _buildDial() {
    const ctx = this.ctx
    const osc = ctx.createOscillator()
    osc.type = 'sine'
    osc.frequency.value = 440
    const gain = ctx.createGain()
    gain.gain.value = 0
    osc.connect(gain).connect(this.masterGain)
    osc.start()
    this._dialOsc = osc
    this._dialGain = gain
  }

  // ── Main update (called every rAF) ─────────────────────────
  update(progress, act) {
    if (!this.ctx) return
    if (act === this._currentAct) {
      // Still same act: just modulate noise in act 1
      if (act === 1) {
        const t = Math.min(progress / 0.25, 1)
        if (this._noiseGain) this._noiseGain.gain.value = t * 0.45
        if (this._noiseFilter) this._noiseFilter.frequency.value = 300 + t * 3700
      }
      return
    }
    // Act changed — transition
    this._currentAct = act
    this._clearIntervals()

    // Silence all
    if (this._noiseGain) this._noiseGain.gain.value = 0
    if (this._dialGain)  this._dialGain.gain.value = 0

    switch (act) {
      case 1:
        // Muffled vacuum (lowpass noise)
        if (this._noiseGain) this._noiseGain.gain.setTargetAtTime(0.3, this.ctx.currentTime, 1)
        break
      case 2:
        // Alarms (Beeps)
        this._alarmInterval = setInterval(() => this._triggerBeep(), 800)
        break
      case 3:
        // Ticking clock
        this._tickInterval = setInterval(() => this._triggerTick(), 1000)
        break
      case 4:
        // Dial tone / Silence
        if (this._dialGain) {
          this._dialGain.gain.setTargetAtTime(0.2, this.ctx.currentTime, 0.5)
        }
        break
    }
  }

  _clearIntervals() {
    if (this._alarmInterval) { clearInterval(this._alarmInterval); this._alarmInterval = null }
    if (this._tickInterval)  { clearInterval(this._tickInterval);  this._tickInterval = null }
  }
}
