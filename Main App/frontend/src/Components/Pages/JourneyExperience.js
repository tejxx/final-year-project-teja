import React, { useEffect, useState } from "react";
import axios from "axios";

const JourneyExperience = () => {
  const [journeys, setJourneys] = useState([]);

  // Fetch journeys from backend
  const fetchJourneys = async () => {
    try {
      const res = await axios.get("http://localhost:5000/journey");
      setJourneys(res.data);
    } catch (error) {
      console.error("Error fetching journeys:", error);
    }
  };

  // Load journeys on mount
  useEffect(() => {
    fetchJourneys();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Initialize Google Map
  const initMap = () => {
    if (!window.google) return; // safety check

    const map = new window.google.maps.Map(document.getElementById("map"), {
      center: { lat: 13.0827, lng: 80.2707 },
      zoom: 11,
    });

    journeys.forEach((j) => {
      if (j.sourceLat && j.sourceLng) {
        new window.google.maps.Marker({
          position: { lat: j.sourceLat, lng: j.sourceLng },
          map,
          title: `${j.source} → ${j.destination}`,
        });
      }
    });
  };

  // Load Google Maps script if not loaded
  useEffect(() => {
    if (!window.google) {
      const script = document.createElement("script");
      script.src = "https://maps.googleapis.com/maps/api/js?key=YOUR_API_KEY"; // replace YOUR_API_KEY
      script.async = true;
      script.onload = initMap;
      document.body.appendChild(script);
    } else {
      initMap();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [journeys]);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Journey Experience</h2>

      {/* GOOGLE MAP */}
      <div
        id="map"
        style={{
          width: "100%",
          height: "400px",
          marginBottom: "20px",
          borderRadius: "10px",
        }}
      ></div>

      {/* JOURNEY LIST */}
      {journeys.length === 0 ? (
        <p>No journeys found. Add some journeys first!</p>
      ) : (
        journeys.map((j, index) => (
          <div
            key={index}
            style={{
              border: "1px solid #ccc",
              padding: "15px",
              borderRadius: "10px",
              marginBottom: "10px",
            }}
          >
            <h3>
              {j.source} → {j.destination}
            </h3>
            <p>
              <b>Source:</b> {j.source}
            </p>
            <p>
              <b>Destination:</b> {j.destination}
            </p>
          </div>
        ))
      )}
    </div>
  );
};

export default JourneyExperience;

