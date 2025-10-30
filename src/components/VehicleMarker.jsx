import React from 'react'
import { Marker } from 'react-leaflet'
import L from 'leaflet'
import carIconUrl from '../assets/car-icon.svg'

// create a rotated div icon or image icon
const CarIcon = (angle) => {
  return L.divIcon({
    className: 'car-div-icon',
    html: `<img src="${carIconUrl}" style="transform: rotate(${angle}deg); width:36px; height:36px;" />`,
    iconSize: [36, 36],
    iconAnchor: [18, 18]
  })
}

export default function VehicleMarker({ position }) {
  if (!position) return null
  return (
    <Marker position={[position.lat, position.lng]} icon={CarIcon(position.bearing || 0)} />
  )
}
