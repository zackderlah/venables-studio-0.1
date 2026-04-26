import { useEffect, useRef } from 'react'

const DEFAULT_BASES = ['0', '1', '<', '>']

export function useDnaCanvas(options = {}) {
  const {
    densityMultiplier = 1,
    alignment = 0.5,
    active = true,
    radius = 150,
    ySpacing = 15,
    yOffsetRatio = 0.1,
    size = 12,
    baseCount = 80,
    strokeStyle = 'rgba(0,0,0,0.15)',
    lineWidth = 1,
    timeStep = 0.008,
    alphaNear = 1,
    alphaFar = 0.3,
    scrollParallax = 0,
    getScrollY,
    color = '0, 0, 0',
    font = 'Helvetica, sans-serif',
    bases = DEFAULT_BASES,
    angleStep = 0.05,
    glowThreshold = 0,
    glowColor = null,
    glowBlur = 10,
    dynamicStroke = false,
    strokeOpacityMultiplier = 0.2,
    getColor,
  } = options

  const canvasRef = useRef(null)
  const rafRef = useRef(null)
  const getScrollYRef = useRef(getScrollY)
  getScrollYRef.current = getScrollY
  const getColorRef = useRef(getColor)
  getColorRef.current = getColor

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas || !active) return undefined

    const ctx = canvas.getContext('2d')
    let width = 0
    let height = 0
    let t = 0
    const particles = []

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      const dpr = window.devicePixelRatio || 1
      width = Math.max(1, Math.floor(rect.width))
      height = Math.max(1, Math.floor(rect.height))
      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      ctx.setTransform(1, 0, 0, 1, 0, 0)
      ctx.scale(dpr, dpr)
    }

    class Particle {
      constructor(y, offset, char) {
        this.y = y
        this.offset = offset
        this.char = char
        this.scale = 1
      }
      update(time) {
        const scrollY = getScrollYRef.current ? getScrollYRef.current() : 0
        const scrollOffset = scrollY * scrollParallax
        const angle = this.y * angleStep + time + scrollOffset + this.offset
        const x3d = Math.sin(angle) * radius
        const z3d = Math.cos(angle) * radius
        const fov = 1000
        const scale = fov / (fov + z3d)
        this.scale = scale
        this.x = width * alignment + x3d * scale
        this.screenY = this.y * ySpacing * scale + height * yOffsetRatio
        this.size = size * scale
        this.alpha = scale > 1 ? alphaNear : alphaFar
      }
      draw() {
        const activeColor = getColorRef.current ? getColorRef.current() : color
        if (glowThreshold && this.scale > glowThreshold) {
          ctx.shadowBlur = glowBlur
          ctx.shadowColor = glowColor || `rgba(${activeColor}, 1)`
        } else {
          ctx.shadowBlur = 0
        }
        ctx.font = `bold ${this.size}px ${font}`
        ctx.fillStyle = `rgba(${activeColor}, ${this.alpha})`
        ctx.textAlign = 'center'
        ctx.fillText(this.char, this.x, this.screenY)
      }
    }

    const count = Math.floor(baseCount * densityMultiplier)
    for (let i = 0; i < count; i += 1) {
      const char = bases[i % bases.length]
      const pairChar = char === '0' ? '1' : char === '1' ? '0' : char === '<' ? '>' : '<'
      particles.push(new Particle(i, 0, char))
      particles.push(new Particle(i, Math.PI, pairChar))
    }

    const animate = () => {
      ctx.clearRect(0, 0, width, height)
      t += timeStep
      const activeColor = getColorRef.current ? getColorRef.current() : color
      if (!dynamicStroke) {
        ctx.strokeStyle = strokeStyle
        ctx.lineWidth = lineWidth
      }
      for (let i = 0; i < particles.length; i += 2) {
        const p1 = particles[i]
        const p2 = particles[i + 1]
        p1.update(t)
        p2.update(t)
        ctx.beginPath()
        if (dynamicStroke) {
          const opacity = Math.min(p1.alpha, p2.alpha) * strokeOpacityMultiplier
          ctx.strokeStyle = `rgba(${activeColor}, ${opacity})`
          ctx.lineWidth = lineWidth
          ctx.shadowBlur = 0
        }
        ctx.moveTo(p1.x, p1.screenY)
        ctx.lineTo(p2.x, p2.screenY)
        ctx.stroke()
        p1.draw()
        p2.draw()
      }
      rafRef.current = requestAnimationFrame(animate)
    }

    resize()
    animate()
    window.addEventListener('resize', resize)

    return () => {
      window.removeEventListener('resize', resize)
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
    }
  }, [
    densityMultiplier,
    alignment,
    active,
    radius,
    ySpacing,
    yOffsetRatio,
    size,
    baseCount,
    strokeStyle,
    lineWidth,
    timeStep,
    alphaNear,
    alphaFar,
    scrollParallax,
    color,
    font,
    bases,
    angleStep,
    glowThreshold,
    glowColor,
    glowBlur,
    dynamicStroke,
    strokeOpacityMultiplier,
  ])

  return canvasRef
}
