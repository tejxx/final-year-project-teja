import React from "react";

const HomePage = () => {
  return (
    <div style={{ fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif" }}>
      {/* HERO SECTION */}
      <section
        style={{
          height: "80vh",
          backgroundImage: "url('/hero-bg.jpg')", // You can replace this with your image
          backgroundSize: "cover",
          backgroundPosition: "center",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          color: "white",
          textAlign: "center",
        }}
      >
        <h1 style={{ fontSize: "3rem", fontWeight: "bold", marginBottom: "20px" }}>
          Welcome to Transit Simplified
        </h1>
        <p style={{ fontSize: "1.2rem", maxWidth: "600px", marginBottom: "30px" }}>
          Explore journeys, track live updates, and connect with travelers like never before.
        </p>
        <a
          href="/journey-experience"
          style={{
            padding: "12px 30px",
            backgroundColor: "#FF6B6B",
            color: "white",
            textDecoration: "none",
            fontWeight: "bold",
            borderRadius: "8px",
            transition: "0.3s",
          }}
          onMouseEnter={(e) => (e.target.style.backgroundColor = "#FF4B4B")}
          onMouseLeave={(e) => (e.target.style.backgroundColor = "#FF6B6B")}
        >
          Explore Journeys
        </a>
      </section>

      {/* FEATURES SECTION */}
      <section style={{ padding: "60px 20px", textAlign: "center" }}>
        <h2 style={{ fontSize: "2rem", marginBottom: "40px" }}>Why Choose Us?</h2>
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            flexWrap: "wrap",
            gap: "30px",
          }}
        >
          <div style={{ flex: "1 1 250px", padding: "20px", boxShadow: "0px 4px 12px rgba(0,0,0,0.1)", borderRadius: "10px" }}>
            <h3>Easy Tracking</h3>
            <p>Get real-time updates on journeys and never miss a stop.</p>
          </div>
          <div style={{ flex: "1 1 250px", padding: "20px", boxShadow: "0px 4px 12px rgba(0,0,0,0.1)", borderRadius: "10px" }}>
            <h3>Journey Experience</h3>
            <p>Share and explore experiences from other travelers.</p>
          </div>
          <div style={{ flex: "1 1 250px", padding: "20px", boxShadow: "0px 4px 12px rgba(0,0,0,0.1)", borderRadius: "10px" }}>
            <h3>Chatbot Assistance</h3>
            <p>Get instant help with our intelligent AI chatbot.</p>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{ padding: "20px", backgroundColor: "#1E40AF", color: "white", textAlign: "center" }}>
        © 2025 Transit Simplified. All rights reserved.
      </footer>
    </div>
  );
};

export default HomePage;
