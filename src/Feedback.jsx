import React, { useState } from "react";

function Feedback() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [rating, setRating] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const API_URL = "https://hottcrivznnhznph-5000.bytexl.net/feedback";

  const handleSubmit = async (e) => {
    e.preventDefault();

    const feedbackData = { name, email, rating, message };

    try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(feedbackData),
      });

      if (response.ok) {
        setSubmitted(true);
        setName("");
        setEmail("");
        setRating("");
        setMessage("");
      } else {
        alert("Error: Feedback not submitted.");
      }
    } catch (error) {
      console.error("Error:", error);
      alert("Server not reachable!");
    }

    setTimeout(() => setSubmitted(false), 4000);
  };

  return (
    <div
      style={{
        width: "100vw",
        minHeight: "100vh",
        padding: "50px 20px",

        /* ✅ PURE WHITE BACKGROUND */
        backgroundColor: "white",

        display: "flex",
        justifyContent: "center",
        alignItems: "flex-start",
        fontFamily: "Inter, Arial, sans-serif",
        boxSizing: "border-box",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: "520px",
          padding: "35px",
          borderRadius: "16px",
          background: "#ffffff",
          boxShadow: "0 10px 40px rgba(0,0,0,0.12)",
        }}
      >
        <h2
          style={{
            textAlign: "center",
            marginBottom: "20px",
            color: "#333",
            fontSize: "28px",
            fontWeight: "700",
          }}
        >
          💬 Share Your Feedback
        </h2>

        {submitted && (
          <div
            style={{
              backgroundColor: "#e8f5e9",
              color: "#2e7d32",
              padding: "14px",
              borderRadius: "8px",
              marginBottom: "18px",
              textAlign: "center",
              fontWeight: "600",
              fontSize: "15px",
              border: "1px solid #c8e6c9",
            }}
          >
            ✅ Thank you for your feedback!
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: "18px" }}>
            <label style={{ fontWeight: "600", marginBottom: "6px", display: "block" }}>
              Name
            </label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter your name"
              style={{
                width: "100%",
                padding: "12px",
                borderRadius: "8px",
                border: "1px solid #ccc",
                fontSize: "16px",
              }}
            />
          </div>

          <div style={{ marginBottom: "18px" }}>
            <label style={{ fontWeight: "600", marginBottom: "6px", display: "block" }}>
              Email
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              style={{
                width: "100%",
                padding: "12px",
                borderRadius: "8px",
                border: "1px solid #ccc",
                fontSize: "16px",
              }}
            />
          </div>

          <div style={{ marginBottom: "18px" }}>
            <label style={{ fontWeight: "600", marginBottom: "6px", display: "block" }}>
              Rating
            </label>
            <select
              required
              value={rating}
              onChange={(e) => setRating(e.target.value)}
              style={{
                width: "100%",
                padding: "12px",
                borderRadius: "8px",
                border: "1px solid #ccc",
                fontSize: "16px",
              }}
            >
              <option value="">Select rating</option>
              <option value="5">⭐⭐⭐⭐⭐ Excellent</option>
              <option value="4">⭐⭐⭐⭐ Good</option>
              <option value="3">⭐⭐⭐ Average</option>
              <option value="2">⭐⭐ Poor</option>
              <option value="1">⭐ Very Poor</option>
            </select>
          </div>

          <div style={{ marginBottom: "18px" }}>
            <label style={{ fontWeight: "600", marginBottom: "6px", display: "block" }}>
              Message
            </label>
            <textarea
              required
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Share your thoughts..."
              rows="4"
              style={{
                width: "100%",
                padding: "12px",
                borderRadius: "8px",
                border: "1px solid #ccc",
                fontSize: "16px",
                resize: "none",
              }}
            ></textarea>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            style={{
              width: "100%",
              padding: "14px",
              border: "none",
              borderRadius: "10px",
              background: "#007bff",
              color: "#fff",
              fontSize: "17px",
              fontWeight: "600",
              cursor: "pointer",
              transition: "0.3s",
            }}
            onMouseOver={(e) => (e.target.style.background = "#0056cc")}
            onMouseOut={(e) => (e.target.style.background = "#007bff")}
          >
            Submit Feedback
          </button>
        </form>
      </div>
    </div>
  );
}

export default Feedback;
