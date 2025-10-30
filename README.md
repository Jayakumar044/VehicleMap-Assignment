# 🚗 Vehicle Movement Simulation App

A **React + Vite + Leaflet** web application that simulates a vehicle moving smoothly along a predefined route on an interactive map.  
This project demonstrates real-time animation, map visualization, and responsive design — ideal for learning frontend simulation concepts.

---

## 🌍 Live Demo
> [[🔗 Click Here to View Demo](https://vehiclemap-jayakumar.netlify.app/)]

---

## 🧭 Features

 **Interactive Map** – Displays a modern Leaflet map with zoom and pan support.  
 **Route Visualization** – Draws the entire travel path with start-to-end route lines.  
 **Real-Time Movement** – Simulates a car moving smoothly along latitude & longitude points.  
 **Trail Tracking** – Displays the red trail behind the vehicle dynamically.  
 **Playback Controls** – Floating icon controls to **Start**, **Pause**, or **Restart** the journey.  
 **Auto-Focus** – The map automatically pans and zooms to keep the vehicle in view.  
 **Responsive Design** – Works perfectly across desktop, tablet, and mobile devices.  

---

## 🧱 Tech Stack

| Technology                                 | Description |
|-------------                               |-------------|
| ⚛️ **React 18**                | UI Library                         |
| ⚡ **Vite**                    | Lightning-fast frontend build tool |
| 🗺️ **Leaflet + React-Leaflet** | Interactive mapping                |
| 🎨 **Heroicons**               | Clean SVG icons for map controls   |
| 💡 **CSS (custom)**            | Responsive layout & modern styling |

---

#  Install dependencies
npm install

#  Run the app locally
npm run dev

## Controls

| Button      | Action                                 |
| ----------  | -------------------------------------- |
| ▶️ Play    | Starts vehicle animation               |
| ⏸️ Pause   | Stops simulation temporarily           |
| 🔄 Restart | Resets route and starts from beginning |



## Future Enhancements

 Add speed control slider

 Show elapsed time, distance, and average speed

 Enable route creation using user click inputs

 Fetch live GPS data from backend (future version)