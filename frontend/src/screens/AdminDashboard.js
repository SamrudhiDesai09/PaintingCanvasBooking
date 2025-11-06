import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const AdminDashboard = () => {
  const [bookings, setBookings] = useState([]);
  const [feedbacks, setFeedbacks] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchAdminData = async () => {
      try {
        const [bookingsRes, feedbackRes] = await Promise.all([
          fetch("http://localhost:5000/all-bookings"),
          fetch("http://localhost:5000/feedback"),
        ]);

        const bookingsData = await bookingsRes.json();
        const feedbackData = await feedbackRes.json();

        setBookings(bookingsData);
        setFeedbacks(feedbackData);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching admin data:", error);
      }
    };

    fetchAdminData();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("adminEmail"); // Or whatever you use for session
    navigate("/login");
  };

  if (loading) return <p style={styles.loading}>Loading admin data...</p>;

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h1 style={styles.title}>👨‍💼 Admin Dashboard</h1>
        <button style={styles.logoutBtn} onClick={handleLogout}>Logout</button>
      </div>

      <div style={styles.section}>
        <h2 style={styles.sectionTitle}>🚗 All Bookings</h2>
        {bookings.length === 0 ? (
          <p>No bookings available.</p>
        ) : (
          <div style={styles.card}>
            <table style={styles.table}>
              <thead>
                <tr>
                  <th>User Email</th>
                  <th>Car Name</th>
                  <th>Seats</th>
                  <th>Fuel</th>
                  <th>Transmission</th>
                  <th>Price</th>
                </tr>
              </thead>
              <tbody>
                {bookings.map((b) => (
                  <tr key={b.id}>
                    <td>{b.userEmail}</td>
                    <td>{b.carName}</td>
                    <td>{b.seats}</td>
                    <td>{b.fuel}</td>
                    <td>{b.transmission}</td>
                    <td>{b.price}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <div style={styles.section}>
        <h2 style={styles.sectionTitle}>📝 All Feedbacks</h2>
        {feedbacks.length === 0 ? (
          <p>No feedbacks submitted yet.</p>
        ) : (
          <div style={styles.card}>
            <table style={styles.table}>
              <thead>
                <tr>
                  <th>User Email</th>
                  <th>Review</th>
                  <th>Rating</th>
                </tr>
              </thead>
              <tbody>
                {feedbacks.map((f) => (
                  <tr key={f.id}>
                    <td>{f.userEmail}</td>
                    <td>{f.review}</td>
                    <td>{f.rating}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

const styles = {
  container: {
    backgroundColor: "#c9c9cc",
    fontFamily: "'Poppins', sans-serif",
    minHeight: "100vh",
    paddingBottom: "40px",
  },
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "20px 40px",
  },
  title: {
    fontSize: "32px",
    fontWeight: "bold",
    color: "#333",
  },
  logoutBtn: {
    backgroundColor: "#e74c3c",
    color: "#fff",
    padding: "10px 20px",
    fontSize: "16px",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
  },
  loading: {
    textAlign: "center",
    fontSize: "18px",
    padding: "40px",
  },
  section: {
    maxWidth: "1000px",
    margin: "40px auto",
    padding: "0 20px",
  },
  sectionTitle: {
    fontSize: "24px",
    color: "#335288",
    marginBottom: "16px",
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: "12px",
    padding: "20px",
    boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
  },
  table: {
    width: "100%",
    borderCollapse: "collapse",
  },
};

export default AdminDashboard;
    