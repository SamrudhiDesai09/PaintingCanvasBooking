import React from "react";
import { Link } from "react-router-dom";
import Navbar from "./Navbar";

const AboutUs = () => {
  return (
    <div style={styles.container}>
      {/* 🏕️ Navbar */}
      <Navbar/>

      {/* 🌍 About Section */}
      <h1 style={styles.title}>🌍 Welcome to Adventure & Tour Booking</h1>
      <p style={styles.text}>
        At <strong>Adventure & Tour Booking</strong>, we bring your travel dreams to life.
        Our mission is to offer unforgettable experiences through well-curated tour packages,
        ensuring you explore the world in the most exciting and hassle-free way.
      </p>

      {/* 🌟 Why Choose Us - Cards */}
      <h2 style={styles.subtitle}>🌟 Why Choose Us?</h2>
      <div style={styles.cardContainer}>
        <div style={styles.card}>
          <h3>🌴 Exclusive Destinations</h3>
          <p>Handpicked locations to give you the best adventure experience.</p>
        </div>
        <div style={styles.card}>
          <h3>💰 Best Price Guarantee</h3>
          <p>Affordable and competitive pricing for every budget.</p>
        </div>
        <div style={styles.card}>
          <h3>🛶 Customized Packages</h3>
          <p>Tailor-made travel plans to suit your needs.</p>
        </div>
        <div style={styles.card}>
          <h3>🚗 Hassle-Free Travel</h3>
          <p>We take care of everything—just pack and go!</p>
        </div>
        <div style={styles.card}>
          <h3>☎ 24/7 Support</h3>
          <p>We’re here to assist you anytime, anywhere.</p>
        </div>
      </div>

      {/* 📍 Office Location */}
      <h2 style={styles.subtitle}>🏢 Visit Our Office</h2>
      <div style={styles.locationCard}>
        <h3>📍 Location</h3>
        <p><strong>456, Adventure Lane, Travel City, Country</strong></p>
        <h3>🕒 Office Timings</h3>
        <p><strong>9 AM - 6 PM (Monday to Saturday)</strong></p>
      </div>
    </div>
  );
};

// 🌟 Styles
const styles = {
  container: { fontFamily: "'Poppins', sans-serif", backgroundColor: "#c9c9cc", minHeight: "100vh", paddingBottom: "40px", textAlign: "center" },
  navbar: { backgroundColor: "#335288", padding: "15px 30px", display: "flex", justifyContent: "space-between", alignItems: "center", color: "#fff" },
  siteName: { margin: "0", fontSize: "24px", fontWeight: "bold" },
  nav: { listStyle: "none", display: "flex", gap: "20px", margin: "0", padding: "0" },
  navLink: { textDecoration: "none", color: "white", fontSize: "18px", fontWeight: "500", padding: "10px", borderRadius: "5px" },
  title: { fontSize: "30px", fontWeight: "bold", color: "#333", marginTop: "20px" },
  text: { fontSize: "18px", color: "#555", maxWidth: "800px", margin: "auto", lineHeight: "1.6" },
  subtitle: { fontSize: "24px", fontWeight: "bold", marginTop: "20px", color: "#222" },
  cardContainer: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: "20px", padding: "20px", maxWidth: "1000px", margin: "auto" },
  card: { backgroundColor: "#fff", padding: "20px", borderRadius: "10px", textAlign: "center", boxShadow: "0 4px 8px rgba(0,0,0,0.2)" },
  locationCard: { backgroundColor: "#fff", padding: "20px", borderRadius: "10px", textAlign: "center", maxWidth: "500px", margin: "20px auto", boxShadow: "0 4px 8px rgba(0,0,0,0.2)" },
};

export default AboutUs;
