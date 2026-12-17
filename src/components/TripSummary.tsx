import { MapPin, CalendarDays, Route } from "lucide-react";

import type { TouristPlace } from "../data/touristPlaces";

interface TripSummaryProps {
  selectedPlaces: TouristPlace[];
  visitDates: Record<number, string>;
}

function TripSummary({ selectedPlaces, visitDates }: TripSummaryProps) {
  const formatDate = (date: string) => {
    if (!date) return "თარიღი არ არის მითითებული";

    return new Intl.DateTimeFormat("ka-GE", {
      day: "2-digit",
      month: "long",
      year: "numeric",
      timeZone: "UTC",
    }).format(new Date(`${date}T00:00:00Z`));
  };

  if (selectedPlaces.length === 0) {
    return null;
  }

  return (
    <div className="mt-6 rounded-2xl border border-emerald-100 bg-linear-to-br from-emerald-50 to-white p-5 sm:p-6">
      <div className="mb-6 flex items-center gap-3">
        <div className="rounded-xl bg-emerald-100 p-3 text-emerald-700">
          <Route size={24} />
        </div>

        <div>
          <h3 className="text-lg font-bold text-gray-900">
            შენი მოგზაურობის გეგმა
          </h3>

          <p className="text-sm text-gray-500">
            {selectedPlaces.length} არჩეული მიმართულება
          </p>
        </div>
      </div>

      <div className="space-y-4">
        {selectedPlaces.map((place, index) => (
          <div key={place.id} className="flex gap-3">
            <div className="flex flex-col items-center">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-emerald-600 text-sm font-bold text-white">
                {index + 1}
              </span>

              {index !== selectedPlaces.length - 1 && (
                <div className="my-1 min-h-8 w-0.5 flex-1 bg-emerald-200" />
              )}
            </div>

            <div className="min-w-0 flex-1 rounded-xl border border-gray-100 bg-white p-4">
              <h4 className="wrap-break-word font-semibold text-gray-900">
                {place.name}
              </h4>

              <p className="mt-1 flex items-center gap-2 text-sm text-gray-500">
                <MapPin size={15} className="shrink-0" />
                {place.region}
              </p>

              <p className="mt-3 flex flex-wrap items-center gap-2 text-sm text-emerald-700">
                <CalendarDays size={15} />
                {visitDates[place.id]
                  ? formatDate(visitDates[place.id])
                  : "თარიღი არ არის მითითებული"}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default TripSummary;
