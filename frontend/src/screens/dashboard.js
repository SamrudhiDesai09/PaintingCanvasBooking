import React from "react";
import { Link } from "react-router-dom";
import Navbar from "./Navbar";
import axios from 'axios';
import adventurebanner from "../assets/image1.jpg";
import travelexplore from "../assets/image2.jpg";
import naturelandscape from "../assets/image3.jpg";
import vacationgetaway from "../assets/image4.jpg";
import mountaintrip from "../assets/image5.jpg";
import beachresort from "../assets/image6.jpg";


const Dashboard = ({ cart, setCart }) => {
  const packages = [
    { id: 1, name: "Himalayan Adventure", duration: "7 Days / 6 Nights", location: "Manali, India", price: "₹25,000", image: adventurebanner },
    { id: 2, name: "Tropical Beach Getaway", duration: "5 Days / 4 Nights", location: "Goa, India", price: "₹30,000", image: travelexplore },
    { id: 3, name: "Desert Safari Experience", duration: "3 Days / 2 Nights", location: "Jaisalmer, India", price: "₹18,000", image: naturelandscape },
    { id: 4, name: "Nature & Wildlife Expedition", duration: "6 Days / 5 Nights", location: "Jim Corbett National Park", price: "₹22,500", image: vacationgetaway },
    { id: 5, name: "Mountain Trekking Adventure", duration: "10 Days / 9 Nights", location: "Leh-Ladakh, India", price: "₹40,000", image: mountaintrip },
    { id: 6, name: "Cultural & Heritage Tour", duration: "8 Days / 7 Nights", location: "Rajasthan, India", price: "₹28,000", image: beachresort },
  ];

  const bookPackage = async (car) => {
    if (!cart.find((item) => item.id === car.id)) {
      setCart([...cart, car]);
    }
  
    try {
      const userEmail = localStorage.getItem("userEmail"); // Assuming user email is stored at login
  
      if (!userEmail) {
        alert("User not logged in!");
        return;
      }
  
      await axios.post("http://localhost:5000/book", {
        userEmail,
        car
      });
  
      alert(`🎉 ${car.name} has been added to the Booked cars and saved to the database!`);
    } catch (err) {
      console.error("Booking error:", err);
      alert("❌ Failed to save booking. Please try again.");
    }
  };


  return (
    <div style={styles.container}>
      {/* 🌍 Navbar */}
      <Navbar/>

      <h2 style={styles.title}>✨ Discover Your Next Adventure ✨</h2>

      {/* 🌍 Tour Package Cards */}
      <div style={styles.grid}>
        {packages.map((tour) => (
          <div key={tour.id} style={styles.card}>
            <img src={tour.image} alt={tour.name} style={styles.image} />
            <h2 style={styles.carName}>{tour.name}</h2>
            <p style={styles.details}>Duration: {tour.duration}</p>
            <p style={styles.details}>Location: {tour.location}</p>
            <p style={styles.price}>{tour.price}</p>
            <button style={styles.button} onClick={() => bookPackage(tour)}>Book Now</button>
          </div>
        ))}
      </div>
    </div>
  );
};

// 🌟 Styles (Unchanged)
const styles = {
  container: { fontFamily: "'Poppins', sans-serif", backgroundColor: "#c9c9cc", minHeight: "100vh", paddingBottom: "40px" },
  navbar: { backgroundColor: "#335288", padding: "15px 30px", display: "flex", justifyContent: "space-between", alignItems: "center", color: "#fff" },
  showroomName: { margin: "0", fontSize: "24px", fontWeight: "bold" },
  nav: { listStyle: "none", display: "flex", gap: "25px", margin: "0", padding: "0" },
  navLink: { textDecoration: "none", color: "white", fontSize: "18px", fontWeight: "500", padding: "10px", borderRadius: "5px" },
  title: { textAlign: "center", fontSize: "30px", fontWeight: "bold", color: "#333", marginTop: "20px" },
  grid: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(350px, 1fr))", gap: "40px", padding: "40px", maxWidth: "1200px", margin: "auto" },
  card: { backgroundColor: "#fff", borderRadius: "12px", padding: "20px", textAlign: "center" },
  image: { width: "100%", borderRadius: "10px", height: "220px", objectFit: "cover" },
  carName: { fontSize: "22px", fontWeight: "bold" },
  details: { fontSize: "16px", color: "#555" },
  price: { fontSize: "20px", fontWeight: "600", color: "#FF5733" },
  button: { backgroundColor: "#9b59b6", color: "#fff", padding: "12px 25px", border: "none", borderRadius: "8px", fontSize: "16px", cursor: "pointer" },
};

export default Dashboard;
