import React, { useState, useEffect } from "react";
import "./HeroSection.css";
import Stars from "./Stars";

import profileImg from "../assets/boy/PP.png";
import bgImg from "../assets/gallery/BG.png";

const HeroSection = () => {
  const fullWord = "Солдатов";
  const [displayText, setDisplayText] = useState("");

  useEffect(() => {
    let index = 0;
    let direction = 1;

    const interval = setInterval(() => {
      index += direction;

      if (index === fullWord.length) {
        direction = -1;
      }
      if (index === 0) {
        direction = 1;
      }

      setDisplayText(fullWord.slice(0, index));
    }, 250);

    return () => clearInterval(interval);
  }, []);

  return (
    <section
      className="hero-container"
      style={{ backgroundImage: `url(${bgImg})` }}
    >
      <Stars />

      {/* NAVBAR */}
      <nav className="navbar">
        <h2 className="logo">
          <span className="first-name">Кирилл</span>{" "}
          <span className="typing-red">{displayText}</span>
        </h2>

        <div className="social-icons">
          <i className="fa-brands fa-facebook"></i>
          <i className="fa-brands fa-instagram"></i>
          <i className="fa-brands fa-twitter"></i>
        </div>
      </nav>

      {/* HERO CONTENT */}
      <div className="hero-content">
        <div className="left">
          <h4>Я хороший мальчик</h4>
          <h1>
            Юный школьник с<br /> большими мечтами
          </h1>

          <div className="buttons">
            <button className="btn-dark">Я люблю учиться и создавать красивые вещи</button>
            <button className="btn-light">Мои работы</button>
          </div>
        </div>

        <div className="right">
          <img src={profileImg} alt="profile" className="hero-img" />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
