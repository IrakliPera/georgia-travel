import { useState } from "react";
import { Search, MapPin } from "lucide-react";

import { destinations } from "../data/destinations";
import DestinationCard from "./DestinationCard";

function Destinations() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("ყველა");

  const categories = [
    "ყველა",
    "მთები",
    "ზღვა",
    "ქალაქები",
    "კულტურა",
    "ბუნება",
  ];

  const filteredDestinations = destinations.filter((destination) => {
    const matchesSearch =
      destination.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      destination.region.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesCategory =
      selectedCategory === "ყველა" || destination.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  return (
    <section id="destinations" className="bg-gray-50 py-20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto">
          <span className="text-emerald-700 font-semibold text-sm">
            აღმოაჩინე საქართველო
          </span>

          <h2 className="text-3xl md:text-4xl font-bold mt-3 text-gray-900">
            პოპულარული მიმართულებები
          </h2>

          <p className="text-gray-500 mt-4 leading-7">
            შეარჩიე შენთვის სასურველი ადგილი და დაიწყე დაუვიწყარი მოგზაურობის
            დაგეგმვა.
          </p>
        </div>

        <div className="max-w-xl mx-auto mt-10 relative">
          <Search
            className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
            size={20}
          />

          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="მოძებნე ქალაქი ან რეგიონი..."
            className="w-full bg-white border border-gray-200 rounded-xl py-4 pl-12 pr-4 outline-none focus:border-emerald-500 transition"
          />
        </div>

        <div className="flex flex-wrap justify-center gap-3 mt-7">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setSelectedCategory(category)}
              className={`px-5 py-2.5 rounded-full text-sm font-medium transition ${
                selectedCategory === category
                  ? "bg-emerald-600 text-white"
                  : "bg-white text-gray-600 border border-gray-200 hover:border-emerald-500"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="mt-12 flex items-center justify-between">
          <h3 className="text-lg font-bold text-gray-900">
            ტურისტული ადგილები
          </h3>

          <span className="text-sm text-gray-500 flex items-center gap-2">
            <MapPin size={16} />
            {filteredDestinations.length} მიმართულება
          </span>
        </div>

        {filteredDestinations.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7 mt-7">
            {filteredDestinations.map((destination) => (
              <DestinationCard key={destination.id} destination={destination} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <p className="text-gray-500 text-lg">მიმართულება ვერ მოიძებნა.</p>

            <button
              onClick={() => {
                setSearchQuery("");
                setSelectedCategory("ყველა");
              }}
              className="mt-4 text-emerald-600 font-semibold hover:underline"
            >
              ფილტრების გასუფთავება
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

export default Destinations;
