export function sumar(a: number, b: number) {
  return a + b
}

export function restar(a: number, b: number) {
  return a - b
}

export function multiplicar(a: number, b: number) {
  return a * b
}

export function dividir(a: number, b: number) {
  return b === 0 ? NaN : a / b
}

export function porcentaje(base: number, pct: number) {
  return base * (pct / 100)
} 
