"use client";

import "leaflet/dist/leaflet.css";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import L from "leaflet";
import { type LocationResult } from "@/app/find-fuel/actions";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

// Fix for default icon not showing in Leaflet
const defaultIcon = new L.Icon({
  iconUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png",
  iconRetinaUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png",
  shadowUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
});

L.Marker.prototype.options.icon = defaultIcon;

const MapPlaceholder = () => {
    return (
      <div
        style={{ height: "100%", width: "100%", background: "#E5E7EB" }}
        className="rounded-lg flex items-center justify-center"
      >
        <p className="text-muted-foreground">Loading map...</p>
      </div>
    );
};

const RecenterAutomatically = ({locations}: {locations: LocationResult[]}) => {
    const map = useMap();
    useEffect(() => {
      if (locations && locations.length > 0) {
        const bounds = new L.LatLngBounds(locations.map(loc => [loc.latitude, loc.longitude]));
        if (bounds.isValid()) {
          map.fitBounds(bounds, { padding: [50, 50] });
        }
      }
    }, [locations, map]);
    return null;
}

export default function MapView({ locations, className }: { locations: LocationResult[], className?: string}) {
  // Only render map after mount to prevent StrictMode double-initialization
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!isMounted) {
    return (
      <div className={cn("relative", className)}>
        <MapPlaceholder />
      </div>
    );
  }

  return (
    <div className={cn("relative", className)}>
      <MapContainer
        center={[18.5204, 73.8567]}
        zoom={12}
        className={cn("h-[400px] w-full rounded-lg z-0")}
        placeholder={<MapPlaceholder />}
        scrollWheelZoom={false}
      >
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        />
        {locations.map((loc, index) => (
          <Marker key={`${loc.latitude}-${loc.longitude}-${index}`} position={[loc.latitude, loc.longitude]}>
            <Popup>
              <b>{loc.name}</b>
              <br />
              {loc.address}
              <br />
              <span style={{ color: loc.availability.toLowerCase() === 'available' ? 'green' : 'orange' }}>
                {loc.availability}
              </span>
            </Popup>
          </Marker>
        ))}
        <RecenterAutomatically locations={locations} />
      </MapContainer>
    </div>
  );
}
