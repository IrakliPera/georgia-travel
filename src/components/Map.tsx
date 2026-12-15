import { useEffect, useRef, useState } from "react";

import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  Polyline,
  useMap,
} from "react-leaflet";

import L from "leaflet";
import type { Marker as LeafletMarker } from "leaflet";

import "leaflet/dist/leaflet.css";

import { MapPin } from "lucide-react";

import { touristPlaces } from "../data/touristPlaces";
import type { TouristPlace } from "../data/touristPlaces";

interface MapProps {
  selectedPlaces: TouristPlace[];
}

const markerIcon = new L.Icon({
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
});

// რუკის ავტომატური გადაადგილება
interface MapControllerProps {
  selectedRegion: string;
  selectedPlaceId: number | null;
  selectedPlaces: TouristPlace[];
}

function MapController({
  selectedRegion,
  selectedPlaceId,
  selectedPlaces,
}: MapControllerProps) {
  const map = useMap();

  useEffect(() => {
    if (selectedPlaceId !== null) {
      const selectedPlace = touristPlaces.find(
        (place) => place.id === selectedPlaceId,
      );

      if (selectedPlace) {
        map.flyTo(selectedPlace.position, 11, {
          duration: 1.5,
        });
      }

      return;
    }

    if (selectedRegion === "ყველა") {
      if (selectedPlaces.length > 1) {
        const bounds = L.latLngBounds(
          selectedPlaces.map((place) => place.position),
        );

        map.flyToBounds(bounds, {
          padding: [50, 50],
          duration: 1.5,
          maxZoom: 9,
        });

        return;
      }

      map.flyTo([42.1, 43.5], 7, {
        duration: 1.5,
      });

      return;
    }

    const regionPlace = touristPlaces.find(
      (place) => place.region === selectedRegion,
    );

    if (regionPlace) {
      map.flyTo(regionPlace.position, 9, {
        duration: 1.5,
      });
    }
  }, [selectedRegion, selectedPlaceId, selectedPlaces, map]);

  return null;
}

// მარკერი, რომელიც არჩევისას Popup-ს ხსნის
interface PlaceMarkerProps {
  place: TouristPlace;
  selectedPlaceId: number | null;
}

function PlaceMarker({ place, selectedPlaceId }: PlaceMarkerProps) {
  const markerRef = useRef<LeafletMarker | null>(null);

  useEffect(() => {
    if (selectedPlaceId === place.id) {
      markerRef.current?.openPopup();
    }
  }, [selectedPlaceId, place.id]);

  return (
    <Marker ref={markerRef} position={place.position} icon={markerIcon}>
      <Popup>
        <div className="min-w-45">
          <h3 className="font-bold text-base">{place.name}</h3>

          <p className="text-sm text-gray-500 mt-1">{place.region}</p>

          <p className="text-sm mt-2">{place.description}</p>

          <p className="text-xs text-gray-500 mt-2">
            კოორდინატები: {place.position[0].toFixed(4)},{" "}
            {place.position[1].toFixed(4)}
          </p>
        </div>
      </Popup>
    </Marker>
  );
}

function Map({ selectedPlaces }: MapProps) {
  const [selectedRegion, setSelectedRegion] = useState("ყველა");

  const [selectedPlaceId, setSelectedPlaceId] = useState<number | null>(null);

  const regions = [
    "ყველა",
    ...new Set(touristPlaces.map((place) => place.region)),
  ];

  const filteredPlaces =
    selectedRegion === "ყველა"
      ? touristPlaces
      : touristPlaces.filter((place) => place.region === selectedRegion);

  // მარშრუტის კოორდინატები
  const routePositions = selectedPlaces.map((place) => place.position);

  // რეგიონის არჩევა
  const handleRegionChange = (region: string) => {
    setSelectedRegion(region);
    setSelectedPlaceId(null);
  };

  // ტურისტული ადგილის არჩევა
  const handlePlaceClick = (placeId: number) => {
    setSelectedPlaceId(placeId);
  };

  return (
    <section id="map" className="py-20 px-6 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-10">
          <span className="text-emerald-600 font-semibold">
            აღმოაჩინე საქართველო
          </span>

          <h2 className="text-3xl md:text-4xl font-bold mt-3">
            ტურისტული რუკა
          </h2>

          <p className="text-gray-500 mt-4">
            აირჩიე რეგიონი და აღმოაჩინე საინტერესო ადგილები.
          </p>
        </div>

        {/* რეგიონების ფილტრი */}
        <div className="flex flex-wrap justify-center gap-3 mb-8">
          {regions.map((region) => (
            <button
              key={region}
              onClick={() => handleRegionChange(region)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition ${
                selectedRegion === region
                  ? "bg-emerald-600 text-white"
                  : "bg-white text-gray-600 border border-gray-200 hover:border-emerald-500"
              }`}
            >
              {region}
            </button>
          ))}
        </div>

        {/* ინტერაქტიული რუკა */}
        <div className="rounded-3xl overflow-hidden shadow-lg border border-gray-200">
          <MapContainer
            center={[42.1, 43.5]}
            zoom={7}
            scrollWheelZoom={false}
            className="w-full h-112.5 md:h-137.5"
          >
            <MapController
              selectedRegion={selectedRegion}
              selectedPlaceId={selectedPlaceId}
              selectedPlaces={selectedPlaces}
            />

            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />

            {/* არჩეული მარშრუტის ხაზი */}
            {routePositions.length > 1 && (
              <Polyline
                positions={routePositions}
                pathOptions={{
                  color: "#059669",
                  weight: 5,
                  opacity: 0.8,
                  dashArray: "10 8",
                }}
              />
            )}

            {filteredPlaces.map((place) => (
              <PlaceMarker
                key={place.id}
                place={place}
                selectedPlaceId={selectedPlaceId}
              />
            ))}
          </MapContainer>
        </div>

        {/* მარშრუტის სტატუსი */}
        {selectedPlaces.length > 0 && (
          <div className="mt-4 rounded-xl border border-emerald-200 bg-emerald-50 p-4">
            <p className="font-semibold text-emerald-800">
              შენი მარშრუტი: {selectedPlaces.length} ადგილი
            </p>

            <p className="mt-1 text-sm text-emerald-700">
              {selectedPlaces.map((place) => place.name).join(" → ")}
            </p>
          </div>
        )}

        {/* ტურისტული ადგილების ბარათები */}
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredPlaces.map((place) => (
            <button
              key={place.id}
              onClick={() => handlePlaceClick(place.id)}
              className={`text-left bg-white p-5 rounded-2xl border transition ${
                selectedPlaceId === place.id
                  ? "border-emerald-500 shadow-md"
                  : "border-gray-100 hover:border-emerald-300 hover:shadow-lg"
              }`}
            >
              <div className="flex gap-3 items-start">
                <MapPin className="text-emerald-600 shrink-0" />

                <div>
                  <h3 className="font-bold">{place.name}</h3>

                  <p className="text-sm text-gray-500 mt-1">{place.region}</p>

                  <p className="text-sm text-gray-600 mt-2">
                    {place.description}
                  </p>

                  <span className="inline-block mt-3 text-sm font-semibold text-emerald-600">
                    რუკაზე ნახვა →
                  </span>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Map;
