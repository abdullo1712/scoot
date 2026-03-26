import React from "react";
import "./Home.css";
import Hero from "../../components/hero/Hero";
import Box from "../../components/box/Box";
import Box1 from "../../components/box/Box1";

function Home() {
  return (
    <div>
      <Hero />
      <div className="container">
        <div className="cards">
          <div className="box">
            <img src="/imgs/homeimg.svg" alt="" />
            <h2>Locate with app</h2>
            <p>
              Use the app to find the nearest scooter to you. We are
              continuously placing scooters in the areas with most demand, so
              one should never be too far away.{" "}
            </p>
          </div>
          <div className="box">
            <img src="/imgs/homeimg1.svg" alt="" />
            <h2>Pick your scooter</h2>
            <p>
              We show the most important info for the scooters closest to you.
              So you know how much charge they have left and can see roughly how
              much it will cost.{" "}
            </p>
          </div>
          <div className="box">
            <img src="/imgs/homeimg2.svg" alt="" />
            <h2>Enjoy the ride</h2>
            <p>
              Scan the QR code and the bike will unlock. Retract the cable lock,
              put on a helmet, and you’re off! Always lock bikes away from
              walkways and accessibility ramps.{" "}
            </p>
          </div>
        </div>
        <Box />
        <Box1 />
        <Box />
      </div>
    </div>
  );
}

export default Home;
