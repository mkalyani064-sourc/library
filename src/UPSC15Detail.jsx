import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import UPSC15 from "./assets/UPSC15.jpeg";

function UPSC15Detail({ isLoggedIn }) {
  const navigate = useNavigate();
  const [isFavorite, setIsFavorite] = useState(false);
  const isAvailableForBorrow = true;

  const bookData = {
    id: 15,
    title:
      "UPSC PYQ Analysis ",
    author: "Avinash",
    image: UPSC15, // ✅ corrected
    description:
      "This is a revised and updated courseware designed for the UPSC Civil Services Preliminary and Main Examinations. It is a comprehensive set, typically including 11+1 books, and also provides monthly current affairs resources. The courseware aims to cover the entire UPSC syllabus and often includes objective question banks and previous year's questions for preparation.",
    favorite: false,
  };

  useEffect(() => {
    const borrowedBooks = JSON.parse(localStorage.getItem("borrowedBooks")) || [];
    const favBook = borrowedBooks.find((b) => b.id === bookData.id && b.favorite);
    if (favBook) setIsFavorite(true);
  }, []);

  const handleBorrow = () => {
    if (!isAvailableForBorrow) {
      alert("❌ Sorry — this book is currently unavailable to borrow.");
      return;
    }

    alert(`${bookData.title} confirmed successfully!\nYou can view it later in your Dashboard.`);

    const borrowedBooks = JSON.parse(localStorage.getItem("borrowedBooks")) || [];
    borrowedBooks.push(bookData);
    localStorage.setItem("borrowedBooks", JSON.stringify(borrowedBooks));

    if (!isLoggedIn) {
      localStorage.setItem("redirectAfterLogin", "/Trending1");
      localStorage.setItem("bookAfterLogin", JSON.stringify(bookData));
      navigate("/login");
      return;
    }
  };

  const handleFavorite = () => {
    const borrowedBooks = JSON.parse(localStorage.getItem("borrowedBooks")) || [];
    const bookIndex = borrowedBooks.findIndex((b) => b.id === bookData.id);

    if (bookIndex >= 0) {
      borrowedBooks[bookIndex].favorite = !borrowedBooks[bookIndex].favorite;
    } else {
      borrowedBooks.push({ ...bookData, favorite: true });
    }

    localStorage.setItem("borrowedBooks", JSON.stringify(borrowedBooks));
    setIsFavorite(!isFavorite);
  };

  return (
    <div
  style={{
    width: "100vw",
    minHeight: "100vh",
    padding: "40px",
    display: "flex",
    justifyContent: "center",
    alignItems: "flex-start",
    gap: "40px",
    flexWrap: "wrap",
    fontFamily: "Arial, sans-serif",

    color: "black",
    colorScheme: "light",
    margin: "0",
    boxSizing: "border-box",
  }}
>
      {/* Book Cover */}
      <img
        src={UPSC15}
        alt="UPSC Book 15"
        style={{
          width: "300px",
          height: "400px",
          objectFit: "cover",
          borderRadius: "10px",
        }}
      />

      {/* Book Details */}
      <div style={{ maxWidth: "600px", textAlign: "left" }}>
        <h1>UPSC Book</h1>
        <p>
          <strong>Title:</strong> UPSC PYQ Analysis
        </p>
        <p>
          <strong>Author:</strong> Avinash
        </p>
        <p>
        <strong>Description:</strong> This is a revised and updated courseware designed for
           the UPSC Civil Services Preliminary and Main Examinations. It is a comprehensive set,
           typically including 11+1 books, and also provides monthly current affairs resources. 
           The courseware aims to cover the entire UPSC syllabus and often includes objective question
           banks and previous year's questions for preparation.
        </p>
        <p>
          <strong>Availability:</strong> Available for borrowing
        </p>

        {/* Action Buttons */}
        <div
          style={{
            marginTop: "20px",
            display: "flex",
            gap: "12px",
            flexWrap: "wrap",
            alignItems: "center",
          }}
        >
          <button
            onClick={handleBorrow}
            style={{
              padding: "12px 18px",
              fontSize: "16px",
              cursor: "pointer",
              borderRadius: "6px",
              backgroundColor: "#007bff",
              color: "#fff",
              border: "none",
            }}
          >
            Confirm Borrow
          </button>

          <button
            onClick={handleFavorite}
            style={{
              padding: "12px 18px",
              fontSize: "16px",
              cursor: "pointer",
              borderRadius: "6px",
              backgroundColor: isFavorite ? "#ff4081" : "#ccc",
              color: "#fff",
              border: "none",
            }}
          >
            {isFavorite ? "♥ Favorited" : "♡ Add to Favorites"}
          </button>
        </div>
      </div>
    </div>
  );
}
export default UPSC15Detail;