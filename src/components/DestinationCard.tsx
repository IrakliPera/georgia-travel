import { MapPin, Star, ArrowUpRight } from "lucide-react";
import type { Destination } from "../types/Destination";
import { Link } from "react-router-dom";

interface DestinationCardProps {
  destination: Destination;
}

function DestinationCard({ destination }: DestinationCardProps) {
  return (
    <article className="group overflow-hidden rounded-2xl border border-gray-100 bg-white hover:shadow-xl transition duration-300">
      <div className="relative overflow-hidden">
        <img
          src={destination.image}
          alt={destination.name}
          className="w-full h-60 object-cover group-hover:scale-105 transition duration-500"
        />

        <div className="absolute top-4 right-4 bg-white rounded-full px-3 py-2 flex items-center gap-1 shadow">
          <Star size={15} className="fill-yellow-400 text-yellow-400" />
          <span className="text-sm font-semibold">{destination.rating}</span>
        </div>
      </div>

      <div className="p-5">
        <div className="flex items-center justify-between mb-3">
          <span className="text-xs font-medium text-emerald-700 bg-emerald-50 px-3 py-1.5 rounded-full">
            {destination.category}
          </span>

          <span className="text-xs text-gray-400 flex items-center gap-1">
            <MapPin size={13} />
            {destination.region}
          </span>
        </div>

        <h3 className="text-xl font-bold text-gray-900">{destination.name}</h3>

        <p className="text-gray-500 text-sm mt-2 leading-6">
          {destination.description}
        </p>

        <Link
          to={`/destination/${destination.id}`}
          className="mt-5 w-full flex items-center justify-between border-t border-gray-100 pt-4 text-sm font-semibold text-emerald-700 hover:text-emerald-900 transition"
        >
          დეტალურად ნახვა
          <ArrowUpRight size={18} />
        </Link>
      </div>
    </article>
  );
}

export default DestinationCard;
