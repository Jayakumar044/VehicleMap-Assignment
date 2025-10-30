import React, { useEffect, useState } from 'react'
import MapView from './components/MapView'
import Controls from './components/Controls'
import MetadataPanel from './components/MetadataPanel'
import { fetchRoute } from './services/routeService'
import './index.css'

export default function App() {
  const [route, setRoute] = useState([])
  const [playing, setPlaying] = useState(false)
  const [vehicleData, setVehicleData] = useState(null)

  useEffect(() => {
    fetchRoute().then(setRoute).catch(err => console.error(err))
  }, [])

  return (
    <div className="app">
      <header className="topbar">
        <h1>Vehicle Movement on Map</h1>
      </header>

      <main className="main-grid">
        <section className="map-container">
          <MapView
            route={route}
            playing={playing}
            setPlaying={setPlaying}
            onVehicleUpdate={setVehicleData} 
          />
        </section>

        <aside className="side-panel">
          <Controls playing={playing} setPlaying={setPlaying} />
          <MetadataPanel vehicleData={vehicleData} />
        </aside>
      </main>

      <footer className="footer">
        
      </footer>
    </div>
  )
}
