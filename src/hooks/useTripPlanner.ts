import { useEffect, useState } from "react";

import { touristPlaces } from "../data/touristPlaces";
import type { TouristPlace } from "../data/touristPlaces";

const STORAGE_KEY = "georgia-travel-trip";
const DATES_STORAGE_KEY = "georgia-travel-dates";

function getSavedPlaces(): TouristPlace[] {
  try {
    const savedTrip = localStorage.getItem(STORAGE_KEY);

    if (!savedTrip) return [];

    const parsedTrip: unknown = JSON.parse(savedTrip);

    if (!Array.isArray(parsedTrip)) return [];

    return parsedTrip
      .map((savedPlace) =>
        touristPlaces.find((place) => place.id === savedPlace?.id),
      )
      .filter((place): place is TouristPlace => place !== undefined);
  } catch {
    return [];
  }
}

function getSavedDates(): Record<number, string> {
  try {
    const savedDates = localStorage.getItem(DATES_STORAGE_KEY);

    return savedDates ? JSON.parse(savedDates) : {};
  } catch {
    return {};
  }
}

export function useTripPlanner() {
  const [selectedPlaces, setSelectedPlaces] =
    useState<TouristPlace[]>(getSavedPlaces);

  const [visitDates, setVisitDates] =
    useState<Record<number, string>>(getSavedDates);

  const [dateErrors, setDateErrors] = useState<Record<number, string>>({});

  // დანარჩენი ფუნქციები აქ რჩება
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(selectedPlaces));
  }, [selectedPlaces]);

  useEffect(() => {
    localStorage.setItem(DATES_STORAGE_KEY, JSON.stringify(visitDates));
  }, [visitDates]);

  const addPlace = (place: TouristPlace) => {
    setSelectedPlaces((previousPlaces) => {
      if (previousPlaces.some((item) => item.id === place.id)) {
        return previousPlaces;
      }

      return [...previousPlaces, place];
    });
  };

  const removePlace = (placeId: number) => {
    setSelectedPlaces((previousPlaces) =>
      previousPlaces.filter((place) => place.id !== placeId),
    );

    setVisitDates((previousDates) => {
      const updatedDates = { ...previousDates };
      delete updatedDates[placeId];
      return updatedDates;
    });
  };

  const clearTrip = () => {
    setSelectedPlaces([]);
    setVisitDates({});
  };

  const movePlace = (currentIndex: number, newIndex: number) => {
    setSelectedPlaces((previousPlaces) => {
      if (
        currentIndex < 0 ||
        newIndex < 0 ||
        currentIndex >= previousPlaces.length ||
        newIndex >= previousPlaces.length
      ) {
        return previousPlaces;
      }

      const updatedPlaces = [...previousPlaces];
      const [movedPlace] = updatedPlaces.splice(currentIndex, 1);

      updatedPlaces.splice(newIndex, 0, movedPlace);

      return updatedPlaces;
    });
  };

  // ვიზიტის თარიღის შეცვლა
  const updateVisitDate = (placeId: number, date: string) => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const selectedDate = new Date(`${date}T00:00:00`);

    if (date && selectedDate < today) {
      setDateErrors((previousErrors) => ({
        ...previousErrors,
        [placeId]: "წარსული თარიღის არჩევა შეუძლებელია.",
      }));

      return;
    }

    setDateErrors((previousErrors) => ({
      ...previousErrors,
      [placeId]: "",
    }));

    setVisitDates((previousDates) => ({
      ...previousDates,
      [placeId]: date,
    }));
  };

  return {
    selectedPlaces,
    visitDates,
    addPlace,
    removePlace,
    clearTrip,
    movePlace,
    updateVisitDate,
    dateErrors,
  };
}
