import React from "react";
import "./Home.css";
import Navbar from "./Navbar";
import { FaMicrophone } from "react-icons/fa";



export default function Home() {
  

  return (
    <section className="hero">
      <Navbar />

      <div className="hero-content">
        <div className="hero-orbit">
          <button className="btn-primary">
            Gesture text will appear here
            <FaMicrophone style={{ marginLeft: "16px" }} />
          </button>
        </div>
      </div>
    </section>
  );
}
