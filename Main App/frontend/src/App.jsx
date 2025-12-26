import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// Pages
import HomePage from "./Components/Pages/HomePage";
import ExploreJourney from "./Components/Pages/ExploreJourney";
import EasyTracking from "./Components/Pages/EasyTracking";
import JourneyExperience from "./Components/Pages/JourneyExperience";
import Chatbot from "./Components/Pages/Chatbot";
import WelcomePage from "./Components/Pages/WelcomePage";
import TransportDashboard from "./Components/Pages/TransportDashboard";


function App() {
  return (
    <Router>   {/* <-- ONLY here */}
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/explore-journey" element={<ExploreJourney />} />
        <Route path="/easy-tracking" element={<EasyTracking />} />
        <Route path="/journey-experience" element={<JourneyExperience />} />
        <Route path="/chatbot" element={<Chatbot />} />
        <Route path="/" element={<WelcomePage />} />
  <Route path="/transport-dashboard" element={<TransportDashboard />} />
      </Routes>
    </Router>
  );
}

export default App;
