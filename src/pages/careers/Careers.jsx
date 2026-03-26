import React from "react";
import "./Careers.css";

import Box from "../../components/box/Box";
import { Button } from "@mui/material";

function Careers() {
  return (
    <div className="careersPage">
      <div className="container">
        <Box />
        <section class="value_section">
          <h1>Why join us?</h1>
          <div class="value_cards">
            <div class="value_box">
              <img src="/imgs/about1.png" alt="" />
              <div class="number">01</div>
              <h2>Our tech</h2>
              <p>
                We’re using cutting edge technology to drive accessible urban
                transportation forward. Our fully electric scooters are a joy to
                ride!
              </p>
            </div>

            <div class="value_box">
              <img src="/imgs/about2.png" alt="" />
              <div class="number">02</div>
              <h2>Our integrity</h2>
              <p>
                We are fully committed to deliver a great yet safe, sustainable
                micro-mobility experience in every city we serve.
              </p>
            </div>

            <div class="value_box">
              <img src="/imgs/about3.png" alt="" />
              <div class="number">03</div>
              <h2>Our community</h2>
              <p>
                We support every community we serve. All workers are paid a
                living wage based on their location and are Scoot employees.
              </p>
            </div>
          </div>
        </section>
        <section className="careers_pas">
          <div className="container">
            <div className="careers_cards">
              <div className="careers_box">
                <div>
                  <h4>General Manager</h4>
                  <p>Jakarta, Indonesia</p>
                </div>
                <Button variant="contained">Apply</Button>
              </div>
              <div className="careers_box">
                <div>
                  <h4>UI/UX Designer</h4>
                  <p>Yokohama, Japan</p>
                </div>
                <Button variant="contained">Apply</Button>
              </div>
              <div className="careers_box">
                <div>
                  <h4>Blog Content Copywriter</h4>
                  <p>New York, United States</p>
                </div>
                <Button variant="contained">Apply</Button>
              </div>
              <div className="careers_box">
                <div>
                  <h4>Graphic Designer</h4>
                  <p>New York, United States</p>
                </div>
                <Button variant="contained">Apply</Button>
              </div>
              <div className="careers_box">
                <div>
                  <h4>Fleet Supervisor</h4>
                  <p>Jakarta, Indonesia</p>
                </div>
                <Button variant="contained">Apply</Button>
              </div>
              <div className="careers_box">
                <div>
                  <h4>UX Analyst</h4>
                  <p>London, United Kingdom</p>
                </div>
                <Button variant="contained">Apply</Button>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

export default Careers;
