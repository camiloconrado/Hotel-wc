import React from "react";
import { Navbar } from "@/components/ui/Navbar";
import { Footer } from "@/components/ui/Footer";
import { Carousel } from "@/components/ui/Carousel";
import { Card } from "@/components/ui/Card";
import { VideoHero } from "@/components/media/VideoHero";
import { hotelSlides } from "@/components/media/HotelImages";
import { HotelCase } from "@/modules/HotelCase";
import "@/styles/ui.css";

export function Home() {
  return (
    <div>
      <Navbar />

      <section id="home" className="container" style={{ paddingTop: 16 }}>
        <h2>Hotel CAC</h2>
        <p>Bienvenido a nuestra experiencia de alojamiento premium. Habitaciones modernas, vista al mar y servicios de primera clase.</p>
      </section>

      <section id="carousel" className="container" style={{ paddingTop: 16, paddingBottom: 100 }}>
        <h2>Explora Nuestro Hotel</h2>
        <Carousel slides={hotelSlides} />
      </section>

      <VideoHero />

      <section id="cards" className="container" style={{ paddingTop: 16, paddingBottom: 16 }}>
        <h2>Servicios</h2>
        <div className="cards">
          <Card title="Habitaciones Deluxe" descripcion="Camas King, balcón privado y vista al mar." cta="Ver habitaciones" />
          <Card title="Restaurante Gourmet" descripcion="Buffet internacional y platos a la carta." cta="Reservar mesa" />
          <Card title="Piscina Infinity" descripcion="Ambiente relajante, cocteles y zona lounge." cta="Ver mas" />
        </div>
      </section >
      
      <HotelCase />
      
      <Footer />
    </div>
  );
}