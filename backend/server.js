// const express = require('express');
// const bodyParser = require('body-parser');
// const cors = require('cors');
// const sqlite3 = require('sqlite3').verbose();

// const app = express();

// // Middleware
// app.use(cors());
// app.use(bodyParser.json());

// // Set up SQLite database
// const db = new sqlite3.Database('./users.db', (err) => {
//   if (err) {
//     console.error('Error opening database:', err.message);
//   } else {
//     console.log('Connected to the SQLite database');

//     // Create all tables sequentially
//     db.serialize(() => {
//       // Create users table
//       db.run(`
//         CREATE TABLE IF NOT EXISTS users (
//           id INTEGER PRIMARY KEY AUTOINCREMENT,
//           name TEXT NOT NULL,
//           email TEXT NOT NULL UNIQUE,
//           password TEXT NOT NULL,
//           phone TEXT NOT NULL,
//           address TEXT NOT NULL
//         )
//       `, (err) => {
//         if (err) console.error("Error creating users table:", err.message);
//         else console.log("✅ Users table ready");
//       });

//       // Create bookings table
//       db.run(`
//         CREATE TABLE IF NOT EXISTS bookings (
//           id INTEGER PRIMARY KEY AUTOINCREMENT,
//           userEmail TEXT NOT NULL,
//           carName TEXT NOT NULL,
//           seats INTEGER,
//           fuel TEXT,
//           transmission TEXT,
//           price TEXT,
//           image TEXT
//         )
//       `, (err) => {
//         if (err) console.error("Error creating bookings table:", err.message);
//         else console.log("✅ Bookings table ready");
//       });

//       // Create feedback table
//       db.run(`
//         CREATE TABLE IF NOT EXISTS feedback (
//           id INTEGER PRIMARY KEY AUTOINCREMENT,
//           userEmail TEXT NOT NULL,
//           review TEXT NOT NULL,
//           rating INTEGER NOT NULL CHECK(rating >= 1 AND rating <= 5)
//         )
//       `, (err) => {
//         if (err) console.error("Error creating feedback table:", err.message);
//         else console.log("✅ Feedback table ready");
//       });
//     });
//   }
// });

// // Registration route
// app.post('/register', (req, res) => {
//   const { name, email, password, confirmPassword, phone, address } = req.body;

//   if (!name || !email || !password || !confirmPassword || !phone || !address) {
//     return res.status(400).json({ error: "All fields are required." });
//   }

//   if (password !== confirmPassword) {
//     return res.status(400).json({ error: "Passwords do not match." });
//   }

//   db.get('SELECT * FROM users WHERE email = ?', [email], (err, row) => {
//     if (err) {
//       console.error('Database error:', err.message);
//       return res.status(500).json({ error: "Error checking email." });
//     }

//     if (row) {
//       return res.status(400).json({ error: "Email already exists." });
//     }

//     const sql = 'INSERT INTO users (name, email, password, phone, address) VALUES (?, ?, ?, ?, ?)';
//     db.run(sql, [name, email, password, phone, address], function (err) {
//       if (err) {
//         console.error('Database error:', err.message);
//         return res.status(500).json({ error: "Error saving user to database." });
//       }

//       res.status(201).json({ message: "Registration successful!" });
//     });
//   });
// });

// // Login route
// app.post('/login', (req, res) => {
//   const { email, password } = req.body;

//   if (!email || !password) {
//     return res.status(400).json({ error: "Email and password are required." });
//   }

//   db.get('SELECT * FROM users WHERE email = ?', [email], (err, row) => {
//     if (err) {
//       console.error('Database error:', err.message);
//       return res.status(500).json({ error: "Error checking email." });
//     }

//     if (!row || row.password !== password) {
//       return res.status(400).json({ error: "Invalid email or password." });
//     }

//     res.status(200).json({ message: "Login successful!" });
//   });
// });

// // Book a car
// app.post('/book', (req, res) => {
//   const { userEmail, car } = req.body;

//   if (!userEmail || !car) {
//     return res.status(400).json({ error: "Missing user email or car data." });
//   }

//   const insertBooking = `
//     INSERT INTO bookings (userEmail, carName, seats, fuel, transmission, price, image)
//     VALUES (?, ?, ?, ?, ?, ?, ?)
//   `;
  
//   db.run(insertBooking, [userEmail, car.name, car.seats, car.fuel, car.transmission, car.price, car.image], function (err) {
//     if (err) {
//       console.error('Error inserting booking:', err.message);
//       return res.status(500).json({ error: "Failed to book car." });
//     }

//     res.status(201).json({ message: "Car booked successfully!" });
//   });
// });

// // Get bookings
// app.post('/bookings', (req, res) => {
//   const { userEmail } = req.body;

//   if (!userEmail) {
//     return res.status(400).json({ error: "User email is required." });
//   }

//   const query = `SELECT * FROM bookings WHERE userEmail = ?`;
//   db.all(query, [userEmail], (err, rows) => {
//     if (err) {
//       console.error("Database error:", err.message);
//       return res.status(500).json({ error: "Failed to fetch bookings." });
//     }

//     res.status(200).json(rows);
//   });
// });

// // Submit feedback
// app.post('/feedback', (req, res) => {
//   const { userEmail, review, rating } = req.body;

//   if (!userEmail || !review || !rating) {
//     return res.status(400).json({ error: "All fields are required." });
//   }

//   const sql = `INSERT INTO feedback (userEmail, review, rating) VALUES (?, ?, ?)`;
//   db.run(sql, [userEmail, review, rating], function (err) {
//     if (err) {
//       console.error('Error inserting feedback:', err.message);
//       return res.status(500).json({ error: "Failed to submit feedback." });
//     }

//     res.status(201).json({ message: "Feedback submitted successfully!", feedbackId: this.lastID });
//   });
// });

// // ✅ Get All Feedbacks
// app.get('/feedback', (req, res) => {
//   db.all('SELECT * FROM feedback ORDER BY id DESC', [], (err, rows) => {
//     if (err) {
//       console.error("Error fetching feedbacks:", err.message);
//       return res.status(500).json({ error: "Failed to fetch feedbacks." });
//     }

//     res.status(200).json(rows);
//   });
// });


// // Start server
// const port = process.env.PORT || 5000;
// app.listen(port, () => {
//   console.log(`🚀 Server running on port ${port}`);
// });


const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const sqlite3 = require('sqlite3').verbose();

const app = express();

// Middleware
app.use(cors());
app.use(bodyParser.json());

// Set up SQLite database
const db = new sqlite3.Database('./users.db', (err) => {
  if (err) {
    console.error('Error opening database:', err.message);
  } else {
    console.log('Connected to the SQLite database');

    db.serialize(() => {
      // Users table
      db.run(`
        CREATE TABLE IF NOT EXISTS users (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          name TEXT NOT NULL,
          email TEXT NOT NULL UNIQUE,
          password TEXT NOT NULL,
          phone TEXT NOT NULL,
          address TEXT NOT NULL
        )
      `, (err) => {
        if (err) console.error("Error creating users table:", err.message);
        else console.log("✅ Users table ready");
      });

      // Admin table
      db.run(`
        CREATE TABLE IF NOT EXISTS admin (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          name TEXT NOT NULL,
          email TEXT NOT NULL UNIQUE,
          password TEXT NOT NULL,
          phone TEXT NOT NULL,
          address TEXT NOT NULL
        )
      `, (err) => {
        if (err) console.error("Error creating admin table:", err.message);
        else console.log("✅ Admin table ready");
      });

      // Bookings table
      db.run(`
        CREATE TABLE IF NOT EXISTS bookings (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          userEmail TEXT NOT NULL,
          carName TEXT NOT NULL,
          seats INTEGER,
          fuel TEXT,
          transmission TEXT,
          price TEXT,
          image TEXT
        )
      `, (err) => {
        if (err) console.error("Error creating bookings table:", err.message);
        else console.log("✅ Bookings table ready");
      });

      // Feedback table
      db.run(`
        CREATE TABLE IF NOT EXISTS feedback (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          userEmail TEXT NOT NULL,
          review TEXT NOT NULL,
          rating INTEGER NOT NULL CHECK(rating >= 1 AND rating <= 5)
        )
      `, (err) => {
        if (err) console.error("Error creating feedback table:", err.message);
        else console.log("✅ Feedback table ready");
      });
    });
  }
});

// Register (user or admin)
app.post('/register', (req, res) => {
  const { name, email, password, confirmPassword, phone, address, role } = req.body;

  if (!name || !email || !password || !confirmPassword || !phone || !address || !role) {
    return res.status(400).json({ error: "All fields are required." });
  }

  if (password !== confirmPassword) {
    return res.status(400).json({ error: "Passwords do not match." });
  }

  const table = role === 'admin' ? 'admin' : 'users';

  db.get(`SELECT * FROM ${table} WHERE email = ?`, [email], (err, row) => {
    if (err) {
      console.error('Database error:', err.message);
      return res.status(500).json({ error: "Error checking email." });
    }

    if (row) {
      return res.status(400).json({ error: "Email already exists." });
    }

    const sql = `INSERT INTO ${table} (name, email, password, phone, address) VALUES (?, ?, ?, ?, ?)`;
    db.run(sql, [name, email, password, phone, address], function (err) {
      if (err) {
        console.error('Database error:', err.message);
        return res.status(500).json({ error: "Error saving to database." });
      }

      res.status(201).json({ message: `${role === 'admin' ? "Admin" : "User"} registration successful!` });
    });
  });
});

// Login (check both user and admin)
app.post('/login', (req, res) => {
  const { email, password } = req.body;

  const checkLogin = (table) => {
    return new Promise((resolve, reject) => {
      db.get(`SELECT * FROM ${table} WHERE email = ?`, [email], (err, row) => {
        if (err) return reject(err);
        if (row && row.password === password) {
          resolve({ table, row });
        } else {
          resolve(null);
        }
      });
    });
  };

  (async () => {
    try {
      const user = await checkLogin('users');
      const admin = user ? null : await checkLogin('admin');

      if (user || admin) {
        const role = user ? 'user' : 'admin';
        res.status(200).json({ message: "Login successful!", role });
      } else {
        res.status(400).json({ error: "Invalid email or password." });
      }
    } catch (err) {
      console.error("Login error:", err.message);
      res.status(500).json({ error: "Error logging in." });
    }
  })();
});

// Book a car
app.post('/book', (req, res) => {
  const { userEmail, car } = req.body;

  if (!userEmail || !car) {
    return res.status(400).json({ error: "Missing user email or car data." });
  }

  const insertBooking = `
    INSERT INTO bookings (userEmail, carName, seats, fuel, transmission, price, image)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `;
  
  db.run(insertBooking, [userEmail, car.name, car.seats, car.fuel, car.transmission, car.price, car.image], function (err) {
    if (err) {
      console.error('Error inserting booking:', err.message);
      return res.status(500).json({ error: "Failed to book car." });
    }

    res.status(201).json({ message: "Car booked successfully!" });
  });
});

// Get bookings by user email
app.post('/bookings', (req, res) => {
  const { userEmail } = req.body;

  if (!userEmail) {
    return res.status(400).json({ error: "User email is required." });
  }

  const query = `SELECT * FROM bookings WHERE userEmail = ?`;
  db.all(query, [userEmail], (err, rows) => {
    if (err) {
      console.error("Database error:", err.message);
      return res.status(500).json({ error: "Failed to fetch bookings." });
    }

    res.status(200).json(rows);
  });
});

// Submit feedback
app.post('/feedback', (req, res) => {
  const { userEmail, review, rating } = req.body;

  if (!userEmail || !review || !rating) {
    return res.status(400).json({ error: "All fields are required." });
  }

  const sql = `INSERT INTO feedback (userEmail, review, rating) VALUES (?, ?, ?)`;
  db.run(sql, [userEmail, review, rating], function (err) {
    if (err) {
      console.error('Error inserting feedback:', err.message);
      return res.status(500).json({ error: "Failed to submit feedback." });
    }

    res.status(201).json({ message: "Feedback submitted successfully!", feedbackId: this.lastID });
  });
});

// Get all feedback
app.get('/feedback', (req, res) => {
  db.all('SELECT * FROM feedback ORDER BY id DESC', [], (err, rows) => {
    if (err) {
      console.error("Error fetching feedbacks:", err.message);
      return res.status(500).json({ error: "Failed to fetch feedbacks." });
    }

    res.status(200).json(rows);
  });
});

// Get all bookings (admin)
app.get('/all-bookings', (req, res) => {
  db.all('SELECT * FROM bookings ORDER BY id DESC', [], (err, rows) => {
    if (err) {
      console.error("Error fetching all bookings:", err.message);
      return res.status(500).json({ error: "Failed to fetch bookings." });
    }

    res.status(200).json(rows);
  });
});


// Start server
const port = process.env.PORT || 5000;
app.listen(port, () => {
  console.log(`🚀 Server running on port ${port}`);
});
