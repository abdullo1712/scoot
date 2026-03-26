import React from "react";
import "./Hero.css";
import { Button } from "@mui/material";

function Hero() {
  return (
    <>
      <div className="hero">
        <div className="container">
          <h1>Scooter sharing made simple</h1>
          <p>
            Scoot takes the hassle out of urban mobility. Our bikes are placed
            in convenient locations in each of our cities. Use our app to locate
            the nearest bike, unlock it with a tap, and you’re away!
          </p>
          <Button className="btn" variant="contained">Get Scootin</Button>
        </div>
      </div>
    </>
  );
}

export default Hero;
