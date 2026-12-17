import type { TouristPlace } from "../data/touristPlaces";

interface UseTripSummaryProps {
  selectedPlaces: TouristPlace[];
  visitDates: Record<number, string>;
}

export function useTripSummary({
  selectedPlaces,
  visitDates,
}: UseTripSummaryProps) {
  // არჩეული ადგილების რაოდენობა
  const totalPlaces = selectedPlaces.length;

  // ადგილები, რომლებსაც თარიღი აქვთ მითითებული
  const datedPlaces = selectedPlaces.filter((place) =>
    Boolean(visitDates[place.id]),
  );

  const placesWithDates = datedPlaces.length;

  // მითითებული თარიღების დალაგება
  const sortedDates = datedPlaces.map((place) => visitDates[place.id]).sort();

  // პირველი და ბოლო თარიღი
  const startDate = sortedDates[0] ?? null;

  const endDate = sortedDates[sortedDates.length - 1] ?? null;

  return {
    totalPlaces,
    placesWithDates,
    startDate,
    endDate,
  };
}
