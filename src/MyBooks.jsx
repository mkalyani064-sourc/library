import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

function MyBooks() {
  const navigate = useNavigate();
  const [borrowedBooks, setBorrowedBooks] = useState([]);

  useEffect(() => {
    const books = JSON.parse(localStorage.getItem("borrowedBooks")) || [];
    setBorrowedBooks(books);
  }, []);

  const handleReturnBook = (index) => {
    const updatedBooks = borrowedBooks.filter((_, i) => i !== index);
    setBorrowedBooks(updatedBooks);
    localStorage.setItem("borrowedBooks", JSON.stringify(updatedBooks));
  };

  return (
    <div
      style={{
        width: "100vw",
        minHeight: "100vh",
        background: "#ffffff",
        padding: "40px 20px",
        boxSizing: "border-box",
        fontFamily: "Inter, Arial, sans-serif",
      }}
    >
      <h1
        style={{
          textAlign: "center",
          marginBottom: "30px",
          fontSize: "32px",
          fontWeight: "700",
          color: "#333",
        }}
      >
        📚 My Borrowed Books
      </h1>

      {/* If no books */}
      {borrowedBooks.length === 0 ? (
        <p style={{ textAlign: "center", fontSize: "20px", color: "#555" }}>
          You haven't borrowed any books yet.
        </p>
      ) : (
        <div
          style={{
            width: "100%",
            maxWidth: "700px",
            margin: "0 auto",
            display: "flex",
            flexDirection: "column",
            gap: "16px",
          }}
        >
          {borrowedBooks.map((book, index) => (
            <div
              key={index}
              style={{
                padding: "18px",
                background: "#fff",
                borderRadius: "10px",
                border: "1px solid #e5e5e5",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                boxShadow: "0 4px 10px rgba(0,0,0,0.05)",
              }}
            >
              {/* Book info */}
              <div>
                <h3 style={{ margin: 0, fontSize: "20px", fontWeight: "600" }}>
                  {book.title}
                </h3>
                <p style={{ margin: "4px 0", color: "#666" }}>
                  Author: {book.author}
                </p>
              </div>

              {/* Return button */}
              <button
                onClick={() => handleReturnBook(index)}
                style={{
                  padding: "10px 16px",
                  background: "#ff4b5c",
                  color: "#fff",
                  border: "none",
                  borderRadius: "6px",
                  cursor: "pointer",
                  fontWeight: "600",
                  transition: "0.2s",
                }}
                onMouseOver={(e) => (e.target.style.background = "#e0002b")}
                onMouseOut={(e) => (e.target.style.background = "#ff4b5c")}
              >
                Return
              </button>
            </div>
          ))}
        </div>
      )}

      <div style={{ textAlign: "center", marginTop: "40px" }}>
        <button
          onClick={() => navigate("/home")}
          style={{
            padding: "14px 30px",
            background: "#4caf50",
            color: "#fff",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
            fontSize: "18px",
            fontWeight: "600",
            transition: "0.2s",
          }}
          onMouseOver={(e) => (e.target.style.background = "#3a8f40")}
          onMouseOut={(e) => (e.target.style.background = "#4caf50")}
        >
          Browse More Books
        </button>
      </div>
    </div>
  );
}

export default MyBooks;