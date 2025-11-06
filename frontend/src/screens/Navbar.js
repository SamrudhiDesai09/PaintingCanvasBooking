
import React from "react";
import { Link } from "react-router-dom";

const Navbar = ({ cart }) => {
  const styles = {
    navbar: {
      backgroundColor: "#9b59b6",
      padding: "15px 30px",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      color: "#fff",
    },
    showroomName: {
      margin: "0",
      fontSize: "24px",
      fontWeight: "bold",
    },
    nav: {
      listStyle: "none",
      display: "flex",
      gap: "25px",
      margin: "0",
      padding: "0",
    },
    navLink: {
      textDecoration: "none",
      color: "white",
      fontSize: "18px",
      fontWeight: "500",
      padding: "10px",
      borderRadius: "5px",
    },
  };

  return (
    <header style={styles.navbar}>
      <h1 style={styles.showroomName}>🚗Adventure Toor booking</h1>
      <nav>
        <ul style={styles.nav}>
          <li><Link to="/" style={styles.navLink}>Dashboard</Link></li>
          <li><Link to="/about" style={styles.navLink}>About Us</Link></li>
          <li><Link to="/cart" style={styles.navLink}>Booked Toors 🛒 ({cart?.length || 0})</Link></li>
          <li><Link to="/ContactUs" style={styles.navLink}>Contact Us</Link></li>
          <li><Link to="/Feedback" style={styles.navLink}>Feedback & Review</Link></li>
        </ul>
      </nav>
    </header>
  );
};

export default Navbar;
