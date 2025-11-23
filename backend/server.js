import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import bcrypt from "bcryptjs";
import cors from "cors";

// Models
import Book from "./models/Book.js";
import User from "./models/User.js";
import Review from "./models/Review.js";
import Feedback from "./models/Feedback.js";

dotenv.config();
const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB connection
mongoose
  .connect(process.env.MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => console.log("✅ Connected to MongoDB"))
  .catch((err) => console.error("❌ MongoDB connection error:", err));

/* =========================
📚 BOOK ROUTES
========================= */

// GET all books
app.get("/books", async (req, res) => {
  try {
    const books = await Book.find();
    res.json(books);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST - Add new book
app.post("/books", async (req, res) => {
  try {
    const { title, author, category, availableCopies } = req.body;
    if (!title || !author || !category || availableCopies == null)
      return res.status(400).json({ message: "All fields are required" });

    const newBook = new Book({ title, author, category, availableCopies });
    await newBook.save();
    res.status(201).json(newBook);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// PUT - Replace book
app.put("/books/:id", async (req, res) => {
  try {
    const { _id, ...updateData } = req.body;
    const updatedBook = await Book.findByIdAndUpdate(req.params.id, updateData, {
      new: true,
      runValidators: true,
    });
    res.json(updatedBook);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// PATCH - Update part of book
app.patch("/books/:id", async (req, res) => {
  try {
    const { _id, ...updateData } = req.body;
    const updatedBook = await Book.findByIdAndUpdate(req.params.id, updateData, {
      new: true,
      runValidators: true,
    });
    res.json(updatedBook);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// DELETE book
app.delete("/books/:id", async (req, res) => {
  try {
    await Book.findByIdAndDelete(req.params.id);
    res.json({ message: "Book deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ===============================
// ✨ FEEDBACK ROUTES
// ===============================

// Get all feedback
app.get("/feedback", async (req, res) => {
  try {
    const feedbacks = await Feedback.find().sort({ date: -1 });
    res.json(feedbacks);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Submit new feedback
app.post("/feedback", async (req, res) => {
  try {
    const { name, email, rating, message } = req.body;

    const newFeedback = new Feedback({
      name,
      email,
      rating,
      message,
    });

    await newFeedback.save();

    res.status(201).json({ message: "Feedback submitted successfully!" });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

/* =========================
👤 USER ROUTES (Updated)
========================= */

// GET all users (exclude passwords)
app.get("/users", async (req, res) => {
  try {
    const users = await User.find().select("-password -confirmPassword");
    res.json(users);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// REGISTER new user (matches new schema)
app.post("/register", async (req, res) => {
  try {
    const { name, email, password, confirmPassword, phone, country } = req.body;

    // Validation
    if (!name || !email || !password || !confirmPassword || !phone || !country) {
      return res.status(400).json({ message: "All fields are required" });
    }

    if (password !== confirmPassword) {
      return res.status(400).json({ message: "Passwords do not match" });
    }

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "User already exists" });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Save user
    const newUser = new User({
      name,
      email,
      password: hashedPassword,
      confirmPassword: hashedPassword, // hashed to match schema
      phone,
      country,
    });

    await newUser.save();

    res.status(201).json({
      message: "User registered successfully",
      user: {
        id: newUser._id,
        name: newUser.name,
        email: newUser.email,
        phone: newUser.phone,
        country: newUser.country,
      },
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// LOGIN user
app.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password)
      return res.status(400).json({ message: "All fields are required" });

    const user = await User.findOne({ email });
    if (!user)
      return res.status(400).json({ message: "Invalid email or password" });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch)
      return res.status(400).json({ message: "Invalid email or password" });

    res.status(200).json({
      message: "Login successful",
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        country: user.country,
      },
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// UPDATE user
app.put("/users/:id", async (req, res) => {
  try {
    const { _id, password, confirmPassword, ...updateData } = req.body;

    if (password && confirmPassword) {
      if (password !== confirmPassword)
        return res.status(400).json({ message: "Passwords do not match" });
      updateData.password = await bcrypt.hash(password, 10);
      updateData.confirmPassword = updateData.password;
    }

    const updatedUser = await User.findByIdAndUpdate(req.params.id, updateData, {
      new: true,
      runValidators: true,
    });

    res.json(updatedUser);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

app.patch("/users/:id", async (req, res) => {
  try {
    const { _id, password, confirmPassword, ...updateData } = req.body;

    if (password && confirmPassword) {
      if (password !== confirmPassword)
        return res.status(400).json({ message: "Passwords do not match" });
      updateData.password = await bcrypt.hash(password, 10);
      updateData.confirmPassword = updateData.password;
    }

    const updatedUser = await User.findByIdAndUpdate(req.params.id, updateData, {
      new: true,
      runValidators: true,
    });

    res.json(updatedUser);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// DELETE user
app.delete("/users/:id", async (req, res) => {
  try {
    await User.findByIdAndDelete(req.params.id);
    res.json({ message: "User deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

/* =========================
💬 REVIEW ROUTES
========================= */

// GET all reviews
app.get("/reviews", async (req, res) => {
  try {
    const reviews = await Review.find()
      .populate("user", "name email")
      .populate("book", "title author");
    res.json(reviews);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST review
app.post("/reviews", async (req, res) => {
  try {
    const { userId, bookId, rating, comment } = req.body;
    const review = new Review({ user: userId, book: bookId, rating, comment });
    await review.save();
    res.status(201).json(review);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// PUT / PATCH review
app.put("/reviews/:id", async (req, res) => {
  try {
    const { _id, ...updateData } = req.body;
    const updatedReview = await Review.findByIdAndUpdate(req.params.id, updateData, {
      new: true,
      runValidators: true,
    });
    res.json(updatedReview);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

app.patch("/reviews/:id", async (req, res) => {
  try {
    const { _id, ...updateData } = req.body;
    const updatedReview = await Review.findByIdAndUpdate(req.params.id, updateData, {
      new: true,
      runValidators: true,
    });
    res.json(updatedReview);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// DELETE review
app.delete("/reviews/:id", async (req, res) => {
  try {
    await Review.findByIdAndDelete(req.params.id);
    res.json({ message: "Review deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

/* =========================
🚀 START SERVER
========================= */
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`🚀 Server running at http://localhost:${PORT}`));