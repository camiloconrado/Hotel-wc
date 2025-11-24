import { sumar, restar, multiplicar, dividir, porcentaje } from "../lib/math"

export function ArithmeticsOps() {
  const a = 10
  const b = 5

  return (
    <div>
      <h2>Operaciones Aritméticas</h2>
      <ul>
        <li>Suma: {sumar(a, b)}</li>
        <li>Resta: {restar(a, b)}</li>
        <li>Multiplicación: {multiplicar(a, b)}</li>
        <li>División: {dividir(a, b)}</li>
        <li>Porcentaje (20% de 10): {porcentaje(10, 20)}</li>
      </ul>
    </div>
  )
}
