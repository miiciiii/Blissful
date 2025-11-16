"use client";

import React, { memo, useEffect, useRef } from "react";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import L from "leaflet";

import { Facility } from "@/types/facility";
import "leaflet/dist/leaflet.css";

const createColorIcon = (color: string) => {
  return new L.DivIcon({
    className: "custom-div-icon", // This class is for Leaflet's wrapper
    html: `<div style="background-color: ${color};" class="marker-pin"></div>`,
    iconSize: [20, 20], // The size of our .marker-pin
    iconAnchor: [10, 10], // The "tip" of the pin (the center of our circle)
    popupAnchor: [0, -10], // Where the popup opens, relative to the iconAnchor
  });
};

// define our colors and icons
const hospitalIcon = createColorIcon("#d9534f"); // Red
const defaultIcon = createColorIcon("#0D9488"); // Default Blue

// helper function to pick the right icon
const getIcon = (type: string) => {
  switch (type) {
    // case 'hospital': return hospitalIcon;
    default:
      return defaultIcon;
  }
};

const MapFlyToController = ({
  facility,
  markerRefs,
}: {
  facility: Facility | null;
  markerRefs: Map<string, L.Marker>;
}) => {
  const map = useMap();

  useEffect(() => {
    if (facility) {
      map.flyTo([facility.location.lat, facility.location.lng], 15);
      const marker = markerRefs.get(facility.name);
      if (marker) {
        setTimeout(() => {
          marker.openPopup();
        }, 100);
      }
    }
  }, [facility, map]);

  return null;
};

// define the props for our component
interface LocationMapProps {
  center: [number, number]; // [lat, lng]
  facilities: Facility[];
  selectedFacility: Facility | null;
  postalCode: string;
}

const LocationMap: React.FC<LocationMapProps> = ({
  center,
  facilities,
  selectedFacility,
}) => {
  const markerRefs = useRef(new Map<string, L.Marker>());

  return (
    <MapContainer
      center={center}
      zoom={10}
      className="h-[586px] w-full rounded-lg z-10"
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors, Tiles style by <a href="https://www.hotosm.org/" target="_blank">Humanitarian OpenStreetMap Team</a>'
        url="https://{s}.tile.openstreetmap.fr/hot/{z}/{x}/{y}.png"
      />

      {/* Loop over facilities and create a Marker for each */}
      {facilities.map((facility) => (
        <Marker
          key={facility.name}
          position={[facility.location.lat, facility.location.lng]}
          icon={getIcon(facility.type)}
          ref={(el) => {
            if (el) {
              markerRefs.current.set(facility.name, el);
            }
          }}
        >
          <Popup>
            <div className="font-bold">{facility.name}</div>
            <div className="text-sm capitalize text-muted-foreground">
              {facility.type}
            </div>
          </Popup>
        </Marker>
      ))}
      <MapFlyToController
        facility={selectedFacility}
        markerRefs={markerRefs.current}
      />
    </MapContainer>
  );
};

export default LocationMap;
