import React from "react";
import "./Box.css";
import { Button } from "@mui/material";

function Box() {
  return (
    <>
      <div className="boxs bir">
        <div className="box_info">
          <h1>Easy to use riding telemetry</h1>
          <p>
            The Scoot app is available with riding telemetry. This means it can
            show you your average speed, how long you've been using the scooter,
            your traveling distance, and many more things all in an easy to use
            app.
          </p>
          <Button className="btn" variant="contained">
            Get Scootin
          </Button>
        </div>
        <div className="box_img">
            <img src="/imgs/img.png" alt="" />
        </div>
      </div>
    </>
  );
}

export default Box;
