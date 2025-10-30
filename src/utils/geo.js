// Linear interpolation between two coords (approx ok for short distances)
export function lerp(a, b, t) {
  return a + (b - a) * t
}

// Interpolate lat/lng
export function interpolateCoord(a, b, t) {
  return { lat: lerp(a.lat, b.lat, t), lng: lerp(a.lng, b.lng, t) }
}

// Haversine distance (meters)
export function haversine(a, b) {
  const R = 6371000
  const toRad = x => (x * Math.PI) / 180
  const dLat = toRad(b.lat - a.lat)
  const dLon = toRad(b.lng - a.lng)
  const la = toRad(a.lat)
  const lb = toRad(b.lat)
  const sin1 = Math.sin(dLat / 2) ** 2 + Math.cos(la) * Math.cos(lb) * Math.sin(dLon / 2) ** 2
  return 2 * R * Math.asin(Math.sqrt(sin1))
}

// Bearing in degrees from a to b
export function bearing(a, b) {
  const toRad = x => (x * Math.PI) / 180
  const toDeg = x => (x * 180) / Math.PI
  const lat1 = toRad(a.lat), lat2 = toRad(b.lat)
  const dLon = toRad(b.lng - a.lng)
  const y = Math.sin(dLon) * Math.cos(lat2)
  const x = Math.cos(lat1) * Math.sin(lat2) - Math.sin(lat1) * Math.cos(lat2) * Math.cos(dLon)
  return (toDeg(Math.atan2(y, x)) + 360) % 360
}
