import { interpolateCoord } from './geo'

export function animateSegment(startPt, endPt, opts) {
  
  const start = performance.now()
  const duration = opts.duration || 2000 
  return new Promise(resolve => {
    function step(now) {
      const elapsed = now - start
      const t = Math.min(1, elapsed / duration)
      const pos = interpolateCoord(startPt, endPt, t)
      const bearing = opts.bearing || 0
      opts.onUpdate({ ...pos, progress: t, bearing })
      if (t < 1) requestAnimationFrame(step)
      else {
        opts.onComplete && opts.onComplete()
        resolve()
      }
    }
    requestAnimationFrame(step)
  })
}
