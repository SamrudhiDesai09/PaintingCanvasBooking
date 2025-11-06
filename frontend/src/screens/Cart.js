
import React, { useEffect, useState } from "react";
import Navbar from "./Navbar";

const Cart = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchBookings = async () => {
    const userEmail = localStorage.getItem("userEmail");
    if (!userEmail) return;

    try {
      const response = await fetch("http://localhost:5000/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userEmail }),
      });

      const data = await response.json();
      if (response.ok) {
        setBookings(data);
      } else {
        console.error("Error fetching bookings:", data.error);
      }
    } catch (err) {
      console.error("Fetch error:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  return (
    <div style={styles.container}>
      <Navbar />
      <h1 style={styles.title}>🛒 Your Cart</h1>
      {loading ? (
        <p style={styles.emptyMessage}>Loading...</p>
      ) : bookings.length === 0 ? (
        <p style={styles.emptyMessage}>Your booked car list is empty.</p>
      ) : (
        <div style={styles.grid}>
          {bookings.map((car) => (
            <div key={car.id} style={styles.card}>
              <img src={car.image} alt={car.carName} style={styles.image} />
              <h2 style={styles.carName}>{car.carName}</h2>
              <p style={styles.details}>Seats: {car.seats} | Fuel: {car.fuel}</p>
              <p style={styles.details}>Transmission: {car.transmission}</p>
              <p style={styles.price}>{car.price}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

const styles = {
  container: { fontFamily: "'Poppins', sans-serif", backgroundColor: "#c9c9cc", minHeight: "100vh", paddingBottom: "40px" },
  title: { textAlign: "center", fontSize: "30px", fontWeight: "bold", color: "#333", marginTop: "20px" },
  emptyMessage: { textAlign: "center", fontSize: "18px", color: "#777" },
  grid: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "30px", padding: "30px", maxWidth: "1100px", margin: "auto" },
  card: { backgroundColor: "#fff", borderRadius: "12px", padding: "15px", textAlign: "center", boxShadow: "0px 4px 8px rgba(0,0,0,0.1)" },
  image: { width: "100%", height: "150px", borderRadius: "10px", objectFit: "cover" },
  carName: { fontSize: "20px", fontWeight: "bold" },
  details: { fontSize: "15px", color: "#555" },
  price: { fontSize: "18px", fontWeight: "600", color: "#FF5733" },
};

export default Cart;
