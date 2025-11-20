// src/components/Map.js

import React from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet'; // Import the main leaflet library

// Create custom icons for different priorities
const highPriorityIcon = new L.Icon({
  iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-red.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/0.7.7/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41]
});

const mediumPriorityIcon = new L.Icon({
  iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-orange.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/0.7.7/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41]
});

const lowPriorityIcon = new L.Icon({
  iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-blue.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/0.7.7/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41]
});

// The LocationPicker for the form remains the same
export function LocationPicker({ onLocationSelect }) {
  // ... (This function is unchanged)
}

// The main Map component is now updated to show all complaints
function Map({ complaints }) {
  const position = [18.62, 73.81]; // Pimpinan-Chinchwad coordinates

  const getIcon = (priority) => {
    switch (priority) {
      case 'HIGH':
        return highPriorityIcon;
      case 'MEDIUM':
        return mediumPriorityIcon;
      default:
        return lowPriorityIcon;
    }
  };

  return (
    <div>
      <h2>Complaint Locations</h2>
      <MapContainer center={position} zoom={12} style={{ height: '400px', width: '100%' }}>
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        />
        {complaints.map(complaint => (
          <Marker 
            key={complaint.id} 
            position={[complaint.latitude, complaint.longitude]}
            icon={getIcon(complaint.priority)}
          >
            <Popup>
              <strong>{complaint.title}</strong><br />
              {complaint.description}
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}

export default Map;