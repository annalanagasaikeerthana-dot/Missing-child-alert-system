import { useEffect, useRef } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import { MissingChild } from '../types';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

// Fix for default marker icons in react-leaflet
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

// Custom red marker for missing children
const redIcon = new L.Icon({
  iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-red.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41]
});

interface LocationMapProps {
  alerts: MissingChild[];
  selectedAlert?: MissingChild | null;
  onMarkerClick?: (alert: MissingChild) => void;
  center?: [number, number];
  zoom?: number;
}

function MapController({ center, zoom }: { center: [number, number]; zoom: number }) {
  const map = useMap();
  
  useEffect(() => {
    map.setView(center, zoom);
  }, [center, zoom, map]);
  
  return null;
}

export function LocationMap({ 
  alerts, 
  selectedAlert, 
  onMarkerClick, 
  center = [37.7749, -122.4194], // Default to San Francisco
  zoom = 12 
}: LocationMapProps) {
  const alertsWithLocation = alerts.filter(
    alert => alert.latitude !== undefined && alert.longitude !== undefined
  );

  // Calculate center based on alerts if available
  const mapCenter = selectedAlert && selectedAlert.latitude && selectedAlert.longitude
    ? [selectedAlert.latitude, selectedAlert.longitude] as [number, number]
    : alertsWithLocation.length > 0 && alertsWithLocation[0].latitude && alertsWithLocation[0].longitude
    ? [alertsWithLocation[0].latitude, alertsWithLocation[0].longitude] as [number, number]
    : center;

  return (
    <div className="h-full w-full rounded-lg overflow-hidden border shadow-sm">
      <MapContainer
        center={mapCenter}
        zoom={zoom}
        style={{ height: '100%', width: '100%' }}
        scrollWheelZoom={true}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <MapController center={mapCenter} zoom={zoom} />
        
        {alertsWithLocation.map((alert) => (
          <Marker
            key={alert.id}
            position={[alert.latitude!, alert.longitude!]}
            icon={redIcon}
            eventHandlers={{
              click: () => onMarkerClick?.(alert)
            }}
          >
            <Popup>
              <div className="p-2">
                <h3 className="font-semibold text-lg">{alert.childName}</h3>
                <p className="text-sm text-gray-600 mt-1">
                  Age: {alert.age} | {alert.gender}
                </p>
                <p className="text-sm mt-1">
                  <strong>Last Seen:</strong> {alert.lastSeenLocation}
                </p>
                <p className="text-sm">
                  <strong>Date:</strong> {new Date(alert.lastSeenDate).toLocaleDateString()}
                </p>
                {alert.caseNumber && (
                  <p className="text-sm mt-1">
                    <strong>Case:</strong> {alert.caseNumber}
                  </p>
                )}
                <p className="text-xs text-gray-500 mt-2">
                  Click for more details
                </p>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}
