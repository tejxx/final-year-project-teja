import React, { useEffect, useState } from "react";

const MyJourney = () => {
  const [source, setSource] = useState("");
  const [destination, setDestination] = useState("");

  useEffect(() => {
    if (window.google) {
      initMap();
    }
  }, []);

  const initMap = () => {
const map = new window.google.maps.Map(document.getElementById("map"), options);
 {
  center: { lat: 13.0827, lng: 80.2707 },
  zoom: 11,
});

  };

  return (
    <div style={{ padding: "30px" }}>
      <h2 style={{ textAlign: "center" }}>Plan Your Journey</h2>

      {/* Inputs */}
      <div style={{ display: "flex", gap: "20px", marginBottom: "20px" }}>
        <input
          type="text"
          placeholder="Enter Source"
          value={source}
          onChange={(e) => setSource(e.target.value)}
          style={{ flex: 1, padding: "12px" }}
        />

        <input
          type="text"
          placeholder="Enter Destination"
          value={destination}
          onChange={(e) => setDestination(e.target.value)}
          style={{ flex: 1, padding: "12px" }}
        />

        <button style={{ padding: "12px 20px" }}>Find Route</button>
      </div>

      {/* MAP HERE 👇 */}
      <div
        id="map"
        style={{
          width: "100%",
          height: "400px",
          borderRadius: "10px",
        }}
      ></div>
    </div>
  );
};

export default MyJourney;
