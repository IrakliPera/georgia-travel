import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Destinations from "./components/Destinations";
import DestinationDetails from "./pages/DestinationDetails";
import Map from "./components/Map";
import TripPlanner from "./components/TripPlanner";
import Footer from "./components/Footer";
import { useTripPlanner } from "./hooks/useTripPlanner";

function App() {
  const {
    selectedPlaces,
    visitDates,
    dateErrors,
    addPlace,
    removePlace,
    clearTrip,
    movePlace,
    updateVisitDate,
  } = useTripPlanner();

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
                visitDates={visitDates}
                dateErrors={dateErrors}
                addPlace={addPlace}
                removePlace={removePlace}
                clearTrip={clearTrip}
                movePlace={movePlace}
                updateVisitDate={updateVisitDate}
              />
            </>
          }
        />

        <Route path="/destination/:id" element={<DestinationDetails />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}

export default App;
