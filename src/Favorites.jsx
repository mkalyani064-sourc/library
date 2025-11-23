import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

function Favorites() {
  const navigate = useNavigate();
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    // Load all books from localStorage
    const allBooks = JSON.parse(localStorage.getItem("borrowedBooks")) || [];
    const favs = allBooks.filter((b) => b.favorite === true);
    setFavorites(favs);
  }, []);

  const removeFavorite = (bookId) => {
    const allBooks = JSON.parse(localStorage.getItem("borrowedBooks")) || [];

    const updatedBooks = allBooks.map((book) =>
      book.id === bookId ? { ...book, favorite: false } : book
    );

    localStorage.setItem("borrowedBooks", JSON.stringify(updatedBooks));

    setFavorites((prev) => prev.filter((b) => b.id !== bookId));
  };

  return (
    <div
      style={{
        width: "100vw",
        minHeight: "100vh",
        backgroundColor: "#eef2f5",
        padding: "40px",
        boxSizing: "border-box",
        fontFamily: "Arial, sans-serif",
        color: "black",
        colorScheme: "light",
      }}
    >
      <h1
        style={{
          textAlign: "center",
          marginBottom: "30px",
          fontSize: "34px",
          fontWeight: "700",
        }}
      >
        My Favorite Books
      </h1>

      {favorites.length === 0 ? (
        <p style={{ textAlign: "center", fontSize: "20px", color: "#666" }}>
          No favorite books yet. Add some!
        </p>
      ) : (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
            gap: "25px",
          }}
        >
          {favorites.map((book) => (
            <div
              key={book.id}
              style={{
                background: "#ffffff",
                padding: "20px",
                borderRadius: "12px",
                boxShadow: "0 4px 14px rgba(0,0,0,0.12)",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
              }}
            >
              {/* Book Title */}
              <h2
                style={{
                  fontSize: "20px",
                  textAlign: "center",
                  marginBottom: "8px",
                  fontWeight: "700",
                }}
              >
                {book.title}
              </h2>

              {/* Author */}
              <p
                style={{
                  fontSize: "16px",
                  color: "#555",
                  marginBottom: "20px",
                  textAlign: "center",
                }}
              >
                {book.author}
              </p>

              {/* Remove Button */}
              <button
                onClick={() => removeFavorite(book.id)}
                style={{
                  padding: "10px 18px",
                  background: "#ff6b6b",
                  color: "#fff",
                  border: "none",
                  borderRadius: "6px",
                  cursor: "pointer",
                  fontSize: "15px",
                  fontWeight: "600",
                }}
              >
                Remove Favorite
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Back Button */}
      <div style={{ textAlign: "center", marginTop: "40px" }}>
        <button
          onClick={() => navigate("/home")}
          style={{
            padding: "12px 28px",
            background: "#007bff",
            color: "#fff",
            border: "none",
            borderRadius: "6px",
            cursor: "pointer",
            fontSize: "16px",
            fontWeight: "600",
          }}
        >
          Browse More Books
        </button>
      </div>
    </div>
  );
}

export default Favorites;