import React from "react";
import logo from "@/assets/logo.svg";
import "@/styles/ui.css";

export function Navbar() {
  return (
    <nav className="navbar">
      <div className="container navbar-inner">
        <div className="brand">
          <img src={logo} alt="Logo" />
          <span>Hotel CAC</span>
        </div>

        <div className="nav-links">
          <a href="#home">Inicio</a>
          <a href="#cards">Servicios</a>
          <a href="#carousel">Experiencias</a>
          <a href="#hotel">Reserva</a>
        </div>

        <div className="nav-actions">
          <a className="btn" href="#contacto">Contáctanos</a>
          <a className="btn primary" href="#hotel">Reservar</a>
        </div>
      </div>
    </nav>
  );
}
