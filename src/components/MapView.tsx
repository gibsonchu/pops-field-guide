"use client";

import { MapContainer, TileLayer, CircleMarker, Tooltip } from "react-leaflet";
import { PopsRecord } from "@/types/pops";
import "leaflet/dist/leaflet.css";

const STATUS_COLORS: Record<string, string> = {
  "Verified Open": "#3f5e44",
  "Needs Check": "#d97706",
  "Reported Issue": "#a8401f",
  Unknown: "#7c8a82",
};

export default function MapView({
  records,
  activeSlug,
  onSelect,
}: {
  records: PopsRecord[];
  activeSlug: string | null;
  onSelect: (slug: string) => void;
}) {
  return (
    <MapContainer
      center={[40.745, -73.99]}
      zoom={12}
      scrollWheelZoom
      className="h-full w-full"
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png"
      />
      {records.map((r) => (
        <CircleMarker
          key={r.slug}
          center={[r.latitude, r.longitude]}
          radius={r.slug === activeSlug ? 11 : 8}
          pathOptions={{
            color: "#fbf6ec",
            weight: 2,
            fillColor: STATUS_COLORS[r.status],
            fillOpacity: 1,
          }}
          eventHandlers={{ click: () => onSelect(r.slug) }}
        >
          <Tooltip direction="top" offset={[0, -8]}>
            {r.name}
          </Tooltip>
        </CircleMarker>
      ))}
    </MapContainer>
  );
}
