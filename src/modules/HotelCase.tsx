import { useState } from "react"
import { porcentaje } from "../lib/math"

export default function HotelCase() {
  const [huespedes, setHuespedes] = useState(1)
  const [dias, setDias] = useState(1)

  const tarifa =
    huespedes === 1 ? 2500 :
    huespedes === 2 ? 4600 :
    5200

  const base = tarifa * dias
  const iva = porcentaje(base, 19)
  const totalConIva = base + iva

  const descuentoPct =
    huespedes === 1 ? 5 :
    huespedes === 2 ? 9 :
    15

  const totalFinal = totalConIva - porcentaje(totalConIva, descuentoPct)

  return (
    <div>
      <h2>Caso del Hotel</h2>

      <div style={{ display: "grid", gap: 8, maxWidth: 250 }}>
        <label>
          Huéspedes:
          <input
            type="number"
            value={huespedes}
            min={1}
            onChange={e => setHuespedes(Number(e.target.value))}
          />
        </label>

        <label>
          Días:
          <input
            type="number"
            value={dias}
            min={1}
            onChange={e => setDias(Number(e.target.value))}
          />
        </label>
      </div>

      <ul>
        <li>Tarifa: ${tarifa}</li>
        <li>Subtotal: ${base}</li>
        <li>IVA (19%): ${iva.toFixed(2)}</li>
        <li>Total con IVA: ${totalConIva.toFixed(2)}</li>
        <li>Descuento aplicado: {descuentoPct}%</li>
        <li><strong>Total final: ${totalFinal.toFixed(2)}</strong></li>
      </ul>
    </div>
  )
}
