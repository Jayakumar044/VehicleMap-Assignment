import React, { useEffect, useMemo, useRef, useState } from "react"
import { MapContainer, TileLayer, Polyline, useMap } from "react-leaflet"
import VehicleMarker from "./VehicleMarker"
import { haversine, bearing, interpolateCoord } from "../utils/geo"


function FitBounds({ route }) {
  const map = useMap()
  useEffect(() => {
    if (route.length > 0) {
      const bounds = route.map((p) => [p.lat, p.lng])
      map.fitBounds(bounds, { padding: [40, 40] })
    }
  }, [map, route])
  return null
}


function AutoFocus({ vehiclePos, trail }) {
  const map = useMap()
  useEffect(() => {
    if (vehiclePos && trail.length > 1) {
      const allPoints = [...trail, [vehiclePos.lat, vehiclePos.lng]]
      map.fitBounds(allPoints, {
        padding: [60, 60],
        animate: true,
        maxZoom: 16,
      })
    }
  }, [vehiclePos, trail, map])
  return null
}

export default function MapView({ route, playing, setPlaying, onVehicleUpdate }) {
  const [vehiclePos, setVehiclePos] = useState(null)
  const [trail, setTrail] = useState([])

  const currentSegmentRef = useRef(0)
  const animationRef = useRef(null)
  const startTimeRef = useRef(null)
  const SPEED_MPS = 15 

  
  useEffect(() => {
    if (!playing || route.length < 2) return

    let cancelled = false
    startTimeRef.current = performance.now()

    const moveVehicle = (now) => {
      if (cancelled) return
      const i = currentSegmentRef.current
      if (i >= route.length - 1) {
        setPlaying(false)
        return
      }

      const a = route[i]
      const b = route[i + 1]

      const distance = haversine(a, b)
      const duration = (distance / SPEED_MPS) * 1000
      const elapsed = (now - startTimeRef.current) % duration
      const t = Math.min(1, elapsed / duration)

      const pos = interpolateCoord(a, b, t)
      const br = bearing(a, b)

      setVehiclePos({ ...pos, bearing: br })
      setTrail((prev) => [...prev, [pos.lat, pos.lng]])

      onVehicleUpdate?.({
        lat: pos.lat.toFixed(6),
        lng: pos.lng.toFixed(6),
        bearing: Math.round(br),
        speed: (SPEED_MPS * 3.6).toFixed(1),
        elapsed: Math.round(elapsed / 1000),
      })

      if (t >= 1) {
        currentSegmentRef.current++
        startTimeRef.current = now
      }

      animationRef.current = requestAnimationFrame(moveVehicle)
    }

    animationRef.current = requestAnimationFrame(moveVehicle)
    return () => {
      cancelled = true
      cancelAnimationFrame(animationRef.current)
    }
  }, [playing, route, setPlaying, onVehicleUpdate])

  // --- Reset on route change
  useEffect(() => {
    currentSegmentRef.current = 0
    setVehiclePos(route.length ? { ...route[0], bearing: 0 } : null)
    setTrail([])
    cancelAnimationFrame(animationRef.current)
  }, [route])

  const fullRoute = useMemo(() => route.map((p) => [p.lat, p.lng]), [route])

  // --- Restart simulation
  const handleRestart = () => {
    cancelAnimationFrame(animationRef.current)
    currentSegmentRef.current = 0
    setTrail([])
    setVehiclePos(route.length ? { ...route[0], bearing: 0 } : null)
    setPlaying(false)
    setTimeout(() => setPlaying(true), 300) // restart after short delay
  }

  return (
    <div style={{ position: "relative", width: "100%", height: "100%" }}>
      <MapContainer
        style={{ height: "100%", width: "100%" }}
        center={route[0] ? [route[0].lat, route[0].lng] : [17.385, 78.486]}
        zoom={14}
        scrollWheelZoom
      >
        <TileLayer
          
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <FitBounds route={route} />

        {/* Full route (gray) */}
        <Polyline positions={fullRoute} color="gray" opacity={0.4} weight={3} />

        {/* Trail (covered path) */}
        {trail.length > 1 && (
          <Polyline positions={trail} color="red" weight={4} opacity={0.8} />
        )}

        {/* Vehicle Marker + Focus */}
        {vehiclePos && (
          <>
            <VehicleMarker position={vehiclePos} />
            <AutoFocus vehiclePos={vehiclePos} trail={trail} />
          </>
        )}
      </MapContainer>

      {/* Overlay Control Bar */}
      <div className="map-controls">
        <button
          className="ctrl-btn"
          onClick={() => setPlaying((p) => !p)}
        >
          {playing ? "⏸️ Pause" : "▶️ Start"}
        </button>
        <button className="ctrl-btn" onClick={handleRestart}>
          🔄 Restart
        </button>
      </div>
    </div>
  )
}
