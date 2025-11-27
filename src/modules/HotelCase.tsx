import React from "react";
import { Card } from "@/components/ui/Card";
import { porcentaje } from "@/lib/math";
import "@/styles/ui.css";

export function HotelCase() {
  const [huespedes, setHuespedes] = React.useState<number | "">("");
  const [dias, setDias] = React.useState<number | "">("");
  const [resultado, setResultado] = React.useState<{
    tarifa: number;
    subtotal: number;
    descuento: number;
    total: number;
  } | null>(null);

  const precios: Record<number, number> = {
    1: 200000,
    2: 350000,
    3: 500000,
  };

  const descuentos: Record<number, number> = {
    1: 0,
    2: 10,
    3: 15,
  };

  function calcular() {
    if (!huespedes || !dias) return;

    const h = Number(huespedes);
    const d = Number(dias);

    if (![1, 2, 3].includes(h)) return;

    const tarifa = precios[h];
    const dctoPct = descuentos[h];

    if (tarifa === undefined || dctoPct === undefined) return;

    const subtotal = tarifa * d;
    const descuento = porcentaje(subtotal, dctoPct);
    const total = subtotal - descuento;

    setResultado({ tarifa, subtotal, descuento, total });
  }

  return (
    <section id="hotel" className="container" style={{ paddingTop: 20 }}>
      <Card
        title="Reserva de Hotel"
        descripcion="Sistema moderno para calcular tarifas por número de huéspedes y cantidad de noches."
      >
        <div style={{ display: "grid", gap: 12, marginTop: 12 }}>
          
          {/* SELECT HUESPEDES */}
          <label style={{ display: "grid", gap: 4 }}>
            <span>Huéspedes:</span>
            <select
              value={huespedes}
              onChange={(e) => {
                const val = Number(e.target.value);
                setHuespedes(val || "");
              }}
            >
              <option value="">Seleccione...</option>
              <option value="1">1 huésped - $200.000</option>
              <option value="2">2 huéspedes - $350.000</option>
              <option value="3">3 huéspedes - $500.000</option>
            </select>
          </label>

          {/* INPUT DIAS */}
          <label style={{ display: "grid", gap: 4 }}>
            <span>Noches:</span>
            <input
              type="number"
              min={1}
              value={dias}
              onChange={(e) => {
                const val = Number(e.target.value);
                setDias(val > 0 ? val : "");
              }}
            />
          </label>

          {/* BOTÓN CALCULAR */}
          <button
            className="btn primary"
            onClick={calcular}
            disabled={!huespedes || !dias}
          >
            Calcular tarifa
          </button>

          {/* RESULTADOS */}
          {resultado && (
            <div
              className="card"
              style={{
                border: "1px solid #e5e7eb",
                borderRadius: 14,
                padding: 16,
                marginTop: 8,
                background: "white",
              }}
            >
              <h4>Resultado</h4>
              <p><strong>Tarifa por noche:</strong> ${resultado.tarifa.toLocaleString()}</p>
              <p><strong>Subtotal:</strong> ${resultado.subtotal.toLocaleString()}</p>
              <p><strong>Descuento aplicado:</strong> ${resultado.descuento.toLocaleString()}</p>
              <p><strong>Total a pagar:</strong> ${resultado.total.toLocaleString()}</p>
            </div>
          )}
        </div>
      </Card>
    </section>
  );
}
