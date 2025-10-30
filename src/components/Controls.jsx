import React from 'react'

export default function Controls({ playing, setPlaying }) {
  return (
    <div className="controls">
      <button className="btn" onClick={() => setPlaying(p => !p)}>
        {playing ? 'Pause' : 'Play'}
      </button>
      <button className="btn" onClick={() => window.location.reload()}>Reset</button>
    </div>
  )
}
