import habitacionImg from "@/assets/HabitacionModerna.jpg";
import piscinaImg from "@/assets/Piscina.jpg";
import restauranteImg from "@/assets/RestauranteGourmet.jpg";

export const hotelSlides = [
  {
    id: "s1",
    content: (
      <img
        src={habitacionImg}
        alt="Habitación moderna"
        style={{ width: "100%", height: "100%", objectFit: "cover" }}
      />
    ),
  },
  {
    id: "s2",
    content: (
      <img
        src={piscinaImg}
        alt="Piscina con vista"
        style={{ width: "100%", height: "100%", objectFit: "cover" }}
      />
    ),
  },
  {
    id: "s3",
    content: (
      <img
        src={restauranteImg}
        alt="Restaurante gourmet"
        style={{ width: "100%", height: "100%", objectFit: "cover" }}
      />
    ),
  },
];
