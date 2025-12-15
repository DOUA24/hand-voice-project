import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { auth } from "./firebase"; 
import { createUserWithEmailAndPassword, signInWithEmailAndPassword } from "firebase/auth";

import "./loginSignup.css";
import user_icon from "../Assets/person.png";
import email_icon from "../Assets/email.png";
import password_icon from "../Assets/password.png";

const LoginSignup = () => {
  const [action, setAction] = useState("Login"); 
  const [name, setName] = useState("");         
  const [email, setEmail] = useState("");       
  const [password, setPassword] = useState(""); 

  const navigate = useNavigate();

  const handleSubmit = async () => {
    if (!email || !password || (action === "Sign Up" && !name)) {
      alert("Veuillez remplir tous les champs !");
      return;
    }

    try {
      if (action === "Sign Up") {
        // Création d'un nouvel utilisateur
        const userCredential = await createUserWithEmailAndPassword(auth, email, password);
        console.log("Utilisateur créé :", userCredential.user);
        alert("Compte créé avec succès !");
        navigate("/"); // Redirige vers la page d'accueil
      } else {
        const userCredential = await signInWithEmailAndPassword(auth, email, password);
        console.log("Utilisateur connecté :", userCredential.user);
        alert("Connexion réussie !");
        navigate("/"); 
      }
    } catch (error) {
      console.error(error.message);
      alert(error.message); 
    }
  };

  return (
    <div className="login-overlay">
      <div className="container">
        <button className="close-btn" onClick={() => navigate("/")}>
          ×
        </button>

        <div className="header">
          <div className="text">{action}</div>
          <div className="underline"></div>
        </div>

        <div className="inputs">
          {action === "Sign Up" && (
            <div className="input">
              <img src={user_icon} alt="" />
              <input
                type="text"
                placeholder="Enter your name"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>
          )}

          <div className="input">
            <img src={email_icon} alt="" />
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="input">
            <img src={password_icon} alt="" />
            <input
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
        </div>

        {action === "Login" && (
          <div className="forgot-password">
            Lost Password? <span>Click Here!</span>
          </div>
        )}

        <div className="submit-container">
          <button
            className="submit"
            onClick={handleSubmit}
          >
            {action}
          </button>

          {action === "Login" ? (
            <div className="signup-link">
              Don’t have an account?{" "}
              <span onClick={() => setAction("Sign Up")}>
                Sign up
              </span>
            </div>
  ) : (
    <div className="signup-link">
      Already have an account?{" "}
      <span onClick={() => setAction("Login")}>
        Login
      </span>
    </div>
  )}
</div>

      </div>
    </div>
  );
};

export default LoginSignup;
