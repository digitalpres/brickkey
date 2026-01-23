import React from "react";
import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import HomePage from "./pages/Home";
import PropertySearch from "./pages/PropertySearch";
import PropertyDetails from "./pages/PropertyDetails";
import MyProperties from "./pages/MyProperties";
import PropertyCompare from "./pages/PropertyCompare";

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/search" element={<PropertySearch />} />
          <Route path="/property/:id" element={<PropertyDetails />} />
          <Route path="/my-properties" element={<MyProperties />} />
          <Route path="/compare" element={<PropertyCompare />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
