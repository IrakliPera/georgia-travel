import { Link, useParams } from "react-router-dom";
import { ArrowLeft, MapPin, Star } from "lucide-react";

import { destinations } from "../data/destinations";

function DestinationDetails() {
  const { id } = useParams();

  const destination = destinations.find((item) => item.id === Number(id));

  if (!destination) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center">
        <h1 className="text-3xl font-bold">მიმართულება ვერ მოიძებნა</h1>

        <Link to="/" className="mt-5 text-emerald-600">
          მთავარ გვერდზე დაბრუნება
        </Link>
      </div>
    );
  }

  return (
    <main className="max-w-7xl mx-auto px-6 py-12">
      <Link
        to="/"
        className="inline-flex items-center gap-2 text-gray-500 hover:text-emerald-600 mb-8"
      >
        <ArrowLeft size={18} />
        უკან დაბრუნება
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
        <div>
          <span className="text-emerald-600 font-semibold">
            {destination.category}
          </span>

          <h1 className="text-4xl md:text-5xl font-bold mt-4">
            {destination.name}
          </h1>

          <p className="flex items-center gap-2 text-gray-500 mt-5">
            <MapPin size={18} />
            {destination.region}
          </p>

          <p className="text-gray-600 leading-8 mt-6">
            {destination.description}
          </p>

          <div className="flex items-center gap-2 mt-6">
            <Star className="text-yellow-400 fill-yellow-400" />
            <span className="font-semibold">{destination.rating}</span>
          </div>
        </div>

        <img
          src={destination.image}
          alt={destination.name}
          className="w-full h-100 object-cover rounded-3xl"
        />
      </div>

      <section className="mt-16">
        <h2 className="text-3xl font-bold">აღმოაჩინე {destination.name}</h2>

        <p className="text-gray-500 mt-3">
          საინტერესო ადგილები, რომლებიც შეგიძლია მოინახულო.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-8">
          {destination.places.map((place, index) => (
            <div
              key={index}
              className="p-6 border border-gray-100 rounded-2xl bg-white hover:shadow-lg transition"
            >
              <MapPin className="text-emerald-600" />

              <h3 className="font-bold text-lg mt-4">{place}</h3>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}

export default DestinationDetails;
