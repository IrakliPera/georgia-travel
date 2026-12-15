import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Destinations from "./components/Destinations";
import DestinationDetails from "./pages/DestinationDetails";
import Map from "./components/Map";
import TripPlanner from "./components/TripPlanner";

import { useTripPlanner } from "./hooks/useTripPlanner";

function App() {
  const { selectedPlaces, addPlace, removePlace, clearTrip } = useTripPlanner();

  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route
          path="/"
          element={
            <>
              <Hero />
              <Destinations />

              <Map selectedPlaces={selectedPlaces} />

              <TripPlanner
                selectedPlaces={selectedPlaces}
                addPlace={addPlace}
                removePlace={removePlace}
                clearTrip={clearTrip}
              />
            </>
          }
        />

        <Route path="/destination/:id" element={<DestinationDetails />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
