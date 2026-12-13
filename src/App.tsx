import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Destinations from "./components/Destinations";
import DestinationDetails from "./pages/DestinationDetails";
import Map from "./components/Map";

function App() {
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
              <Map />
            </>
          }
        />

        <Route path="/destination/:id" element={<DestinationDetails />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
