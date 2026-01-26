import React from "react";
import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import HomePage from "./pages/Home";
import PropertySearch from "./pages/PropertySearch";
import PropertyDetails from "./pages/PropertyDetails";
import MyProperties from "./pages/MyProperties";
import PropertyCompare from "./pages/PropertyCompare";
import GetStarted from "./pages/GetStarted";
import VerifyOwnership from "./pages/VerifyOwnership";
import ContractorDashboard from "./pages/ContractorDashboard";
import ProfessionalDashboard from "./pages/ProfessionalDashboard";
import AgentDashboard from "./pages/AgentDashboard";
import BuyerDashboard from "./pages/BuyerDashboard";
import WhyBrickkey from "./pages/WhyBrickkey";
import Features from "./pages/Features";
import FindTradesman from "./pages/FindTradesman";
import FindAgent from "./pages/FindAgent";
import Pricing from "./pages/Pricing";
import AIAssistant from "./pages/AIAssistant";

function App() {
  return (
    <AuthProvider>
      <div className="App">
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/search" element={<PropertySearch />} />
            <Route path="/property/:id" element={<PropertyDetails />} />
            <Route path="/my-properties" element={<MyProperties />} />
            <Route path="/compare" element={<PropertyCompare />} />
            <Route path="/get-started" element={<GetStarted />} />
            <Route path="/verify-ownership" element={<VerifyOwnership />} />
            <Route path="/contractor" element={<ContractorDashboard />} />
            <Route path="/professional" element={<ProfessionalDashboard />} />
            <Route path="/agent" element={<AgentDashboard />} />
            <Route path="/buyer" element={<BuyerDashboard />} />
            <Route path="/why-brickkey" element={<WhyBrickkey />} />
            <Route path="/features" element={<Features />} />
            <Route path="/find-tradesman" element={<FindTradesman />} />
            <Route path="/find-agent" element={<FindAgent />} />
            <Route path="/pricing" element={<Pricing />} />
            <Route path="/ai-assistant" element={<AIAssistant />} />
          </Routes>
        </BrowserRouter>
      </div>
    </AuthProvider>
  );
}

export default App;
