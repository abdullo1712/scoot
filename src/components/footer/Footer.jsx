import React from "react";
import "./Footer.css";
import { NavLink } from "react-router-dom";
import { FaFacebookSquare, FaInstagram, FaTwitter } from "react-icons/fa";

function Footer() {
  return (
    <>
      <footer>
        <div className="container">
          <div className="footercss">
            <h1>Sign up and Scoot off today</h1>
            <img src="/imgs/footer.png" alt="" />
          </div>
        </div>
        <div className="footerend">
          <div className="container">
            <div className="footer_info">
              <img src="/imgs/logo1.svg" alt="" />
              <ul>
                <li>
                  <NavLink to={"/"}>Home</NavLink>
                </li>
                <li>
                  <NavLink to={"/about"}>About</NavLink>
                </li>
                <li>
                  <NavLink to={"/location"}>Location</NavLink>
                </li>
                <li>
                  <NavLink to={"/careers"}>Careers</NavLink>
                </li>
              </ul>
            </div>
            <div className="footer_icon">
             <FaFacebookSquare />
             <FaTwitter />
             <FaInstagram />
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}

export default Footer;
