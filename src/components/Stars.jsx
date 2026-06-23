import React from "react";
import "../components/Stars.css";

const Stars = () => {
  const fallingStars = Array.from({ length: 60 });
  const twinkleStars = Array.from({ length: 10 });

  return (
    <div className="stars-wrapper">
      {fallingStars.map((_, i) => (
        <div key={"fall"+i} className="star"></div>
      ))}

      {twinkleStars.map((_, i) => (
        <div key={"twinkle"+i} className="twinkle-star"></div>
      ))}
    </div>
  );
};

export default Stars;
