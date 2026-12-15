
import { useEffect, useState } from "react";

import { touristPlaces } from "../data/touristPlaces";
import type { TouristPlace } from "../data/touristPlaces";

const STORAGE_KEY = "georgia-travel-trip";

function getSavedPlaces(): TouristPlace[] {
  try {
    const savedTrip = localStorage.getItem(STORAGE_KEY);

    if (!savedTrip) {
      return [];
    }

    const parsedTrip: unknown = JSON.parse(savedTrip);

    if (!Array.isArray(parsedTrip)) {
      return [];
    }

    return parsedTrip
      .map((savedPlace) =>
        touristPlaces.find(
          (place) => place.id === savedPlace?.id
        )
      )
      .filter(
        (place): place is TouristPlace => place !== undefined
      );
  } catch {
    return [];
  }
}

export function useTripPlanner() {
  const [selectedPlaces, setSelectedPlaces] =
    useState<TouristPlace[]>(getSavedPlaces);

  useEffect(() => {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(selectedPlaces)
    );
  }, [selectedPlaces]);

  const addPlace = (place: TouristPlace) => {
    setSelectedPlaces((previousPlaces) => {
      const alreadyExists = previousPlaces.some(
        (item) => item.id === place.id
      );

      if (alreadyExists) {
        return previousPlaces;
      }

      return [...previousPlaces, place];
    });
  };

  const removePlace = (placeId: number) => {
    setSelectedPlaces((previousPlaces) =>
      previousPlaces.filter((place) => place.id !== placeId)
    );
  };

  const clearTrip = () => {
    setSelectedPlaces([]);
  };

  return {
    selectedPlaces,
    addPlace,
    removePlace,
    clearTrip,
  };
}
