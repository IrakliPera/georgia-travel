import { useState } from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";

import L from "leaflet";
import "leaflet/dist/leaflet.css";

import { MapPin } from "lucide-react";
import { touristPlaces } from "../data/touristPlaces";

// Leaflet-ის მარკერის გამოსახულება
const markerIcon = new L.Icon({
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
});

function Map() {
  const [selectedRegion, setSelectedRegion] = useState("ყველა");

  const regions = [
    "ყველა",
    ...new Set(touristPlaces.map((place) => place.region)),
  ];

  const filteredPlaces =
    selectedRegion === "ყველა"
      ? touristPlaces
      : touristPlaces.filter((place) => place.region === selectedRegion);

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

        <div className="flex flex-wrap justify-center gap-3 mb-8">
          {regions.map((region) => (
            <button
              key={region}
              onClick={() => setSelectedRegion(region)}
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

        <div className="rounded-3xl overflow-hidden shadow-lg border border-gray-200">
          <MapContainer
            center={[42.1, 43.5]}
            zoom={7}
            scrollWheelZoom={false}
            className="w-full h-112.5 md:h-137.5"
          >
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />

            {filteredPlaces.map((place) => (
              <Marker
                key={place.id}
                position={place.position}
                icon={markerIcon}
              >
                <Popup>
                  <div className="min-w-45">
                    <h3 className="font-bold text-base">{place.name}</h3>

                    <p className="text-sm text-gray-500 mt-1">{place.region}</p>

                    <p className="text-sm mt-2">{place.description}</p>
                  </div>
                </Popup>
              </Marker>
            ))}
          </MapContainer>
        </div>

        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredPlaces.map((place) => (
            <div
              key={place.id}
              className="bg-white p-5 rounded-2xl border border-gray-100 flex gap-3 items-start"
            >
              <MapPin className="text-emerald-600 shrink-0" />

              <div>
                <h3 className="font-bold">{place.name}</h3>
                <p className="text-sm text-gray-500 mt-1">{place.region}</p>
                <p className="text-sm text-gray-600 mt-2">
                  {place.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Map;
