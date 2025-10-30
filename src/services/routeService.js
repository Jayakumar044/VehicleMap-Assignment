export async function fetchRoute() {
  const res = await fetch('/dummy-route.json')
  if (!res.ok) throw new Error('Failed to load route')
  const data = await res.json()
  
  return data.map(pt => ({
    lat: Number(pt.latitude),
    lng: Number(pt.longitude),
    timestamp: pt.timestamp ? new Date(pt.timestamp) : null
  }))
}
