import React from 'react'

export default function MetadataPanel({ vehicleData }) {
  return (
    <div className="metadata">
      <h3>Vehicle Info</h3>
      {vehicleData ? (
        <>
          <p>Latitude: <b>{vehicleData.lat}</b></p>
          <p>Longitude: <b>{vehicleData.lng}</b></p>
          <p>Speed: <b>{vehicleData.speed} km/h</b></p>
          <p>Elapsed: <b>{vehicleData.elapsed}s</b></p>
          <p>Bearing: <b>{vehicleData.bearing}°</b></p>
        </>
      ) : (
        <p>Simulation not started</p>
      )}
    </div>
  )
}
