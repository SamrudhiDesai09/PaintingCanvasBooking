import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Navbar from './Navbar';

const Feedback = () => {
  const [userEmail, setUserEmail] = useState('');
  const [review, setReview] = useState('');
  const [rating, setRating] = useState(5);
  const [feedbacks, setFeedbacks] = useState([]);

  // Fetch user email from localStorage on component mount
  useEffect(() => {
    const email = localStorage.getItem('userEmail');
    if (email) {
      setUserEmail(email);
      console.log("Fetched userEmail from localStorage:", email);
    } else {
      console.warn("No userEmail found in localStorage");
    }
  }, []);

  const fetchFeedbacks = async () => {
    try {
      const res = await axios.get('http://localhost:5000/feedback');
      setFeedbacks(res.data);
    } catch (err) {
      console.error('Error fetching feedbacks', err);
    }
  };

  useEffect(() => {
    fetchFeedbacks();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!review || !rating || !userEmail) {
      console.warn("Missing review, rating, or userEmail");
      return;
    }

    try {
      await axios.post('http://localhost:5000/feedback', {
        userEmail,
        review,
        rating,
      });
      setReview('');
      setRating(5);
      fetchFeedbacks(); // refresh list
    } catch (err) {
      console.error('Error submitting feedback', err);
    }
  };

  return (
    <div style={styles.container}>
      <Navbar />
      <h2 style={styles.title}>📝 Feedback & Reviews</h2>

      <form onSubmit={handleSubmit} style={styles.card}>
        <textarea
          value={review}
          onChange={(e) => setReview(e.target.value)}
          placeholder="Write your feedback here..."
          required
          style={styles.textarea}
        />
        <br />
        <label style={styles.label}>Rating: </label>
        <select
          value={rating}
          onChange={(e) => setRating(Number(e.target.value))}
          style={styles.select}
        >
          {[1, 2, 3, 4, 5].map((num) => (
            <option key={num} value={num}>{num}</option>
          ))}
        </select>
        <br />
        <button type="submit" style={styles.button}>Submit Feedback</button>
      </form>

      <h3 style={{ textAlign: "center", marginTop: "40px" }}>All Feedback</h3>
      <div style={styles.grid}>
        {feedbacks.map((fb) => (
          <div key={fb.id} style={styles.card}>
            <strong>{fb.userEmail}</strong> rated <strong>{fb.rating}/5</strong>
            <p style={{ marginTop: "10px" }}>{fb.review}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

const styles = {
  container: {
    fontFamily: "'Poppins', sans-serif",
    backgroundColor: "#c9c9cc",
    minHeight: "100vh",
  },
  title: {
    textAlign: "center",
    fontSize: "30px",
    fontWeight: "bold",
    color: "#333",
    marginBottom: "30px",
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: "12px",
    padding: "20px",
    marginBottom: "20px",
    maxWidth: "600px",
    margin: "auto",
    boxShadow: "0px 4px 12px rgba(0, 0, 0, 0.1)"
  },
  textarea: {
    width: "100%",
    height: "100px",
    padding: "10px",
    fontSize: "16px",
    borderRadius: "8px",
    border: "1px solid #ccc",
    resize: "none"
  },
  label: {
    fontSize: "16px",
    marginRight: "10px",
  },
  select: {
    padding: "8px 12px",
    fontSize: "16px",
    borderRadius: "8px",
    border: "1px solid #ccc",
    marginTop: "10px"
  },
  button: {
    backgroundColor: "#9b59b6",
    color: "#fff",
    padding: "12px 25px",
    border: "none",
    borderRadius: "8px",
    fontSize: "16px",
    cursor: "pointer",
    marginTop: "20px"
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(350px, 1fr))",
    gap: "20px",
    padding: "20px",
    maxWidth: "1200px",
    margin: "auto"
  }
};

export default Feedback;
