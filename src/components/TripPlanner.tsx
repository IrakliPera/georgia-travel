import { MapPin, Plus, Trash2, Route, CalendarDays } from "lucide-react";

import { touristPlaces } from "../data/touristPlaces";
import type { TouristPlace } from "../data/touristPlaces";

interface TripPlannerProps {
  selectedPlaces: TouristPlace[];
  addPlace: (place: TouristPlace) => void;
  removePlace: (placeId: number) => void;
  clearTrip: () => void;
}

function TripPlanner({
  selectedPlaces,
  addPlace,
  removePlace,
  clearTrip,
}: TripPlannerProps) {
  const isSelected = (placeId: number) =>
    selectedPlaces.some((place) => place.id === placeId);

  return (
    <section id="trip-planner" className="bg-gray-50 py-20">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-10 text-center">
          <span className="mb-3 inline-flex items-center gap-2 rounded-full bg-emerald-100 px-4 py-2 text-sm font-medium text-emerald-700">
            <Route size={16} />
            შენი მოგზაურობა
          </span>

          <h2 className="text-3xl font-bold text-gray-900 md:text-4xl">
            დაგეგმე შენი მარშრუტი
          </h2>

          <p className="mx-auto mt-3 max-w-2xl text-gray-500">
            აირჩიე სასურველი ადგილები და შექმენი საკუთარი სამოგზაურო მარშრუტი
            საქართველოში.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-2">
          <div className="rounded-2xl border border-gray-200 bg-white p-6">
            <h3 className="mb-5 flex items-center gap-2 text-xl font-semibold text-gray-900">
              <MapPin className="text-emerald-600" />
              აირჩიე ადგილები
            </h3>

            <div className="space-y-3">
              {touristPlaces.map((place) => {
                const selected = isSelected(place.id);

                return (
                  <div
                    key={place.id}
                    className="flex items-center justify-between gap-3 rounded-xl border border-gray-100 p-4"
                  >
                    <div>
                      <h4 className="font-semibold text-gray-900">
                        {place.name}
                      </h4>
                      <p className="text-sm text-gray-500">{place.region}</p>
                    </div>

                    <button
                      type="button"
                      onClick={() => addPlace(place)}
                      disabled={selected}
                      className={`flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition ${
                        selected
                          ? "cursor-not-allowed bg-gray-100 text-gray-400"
                          : "bg-emerald-600 text-white hover:bg-emerald-700"
                      }`}
                    >
                      <Plus size={16} />
                      {selected ? "დამატებულია" : "დამატება"}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="h-fit rounded-2xl border border-gray-200 bg-white p-6">
            <div className="mb-5 flex items-center justify-between gap-3">
              <h3 className="flex items-center gap-2 text-xl font-semibold text-gray-900">
                <CalendarDays className="text-emerald-600" />
                ჩემი მარშრუტი
              </h3>

              <span className="rounded-full bg-emerald-100 px-3 py-1 text-sm font-semibold text-emerald-700">
                {selectedPlaces.length} ადგილი
              </span>
            </div>

            {selectedPlaces.length === 0 ? (
              <div className="rounded-xl bg-gray-50 py-12 text-center">
                <Route size={40} className="mx-auto mb-3 text-gray-300" />
                <p className="font-medium text-gray-600">
                  შენი მარშრუტი ჯერ ცარიელია.
                </p>
                <p className="mt-1 text-sm text-gray-400">
                  დაამატე სასურველი ადგილები.
                </p>
              </div>
            ) : (
              <>
                <div className="space-y-3">
                  {selectedPlaces.map((place, index) => (
                    <div
                      key={place.id}
                      className="flex items-center justify-between gap-3 rounded-xl border border-gray-100 p-4"
                    >
                      <div className="flex items-center gap-3">
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-sm font-bold text-emerald-700">
                          {index + 1}
                        </span>

                        <div>
                          <h4 className="font-semibold text-gray-900">
                            {place.name}
                          </h4>
                          <p className="text-sm text-gray-500">
                            {place.region}
                          </p>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => removePlace(place.id)}
                        aria-label={`${place.name}-ის წაშლა`}
                        className="rounded-lg p-2 text-red-500 transition hover:bg-red-50"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={clearTrip}
                  className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl border border-red-200 py-3 font-medium text-red-600 transition hover:bg-red-50"
                >
                  <Trash2 size={18} />
                  მარშრუტის გასუფთავება
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export default TripPlanner;
