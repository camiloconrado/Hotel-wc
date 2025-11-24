export function DecisionDemo() {
  const x = 12
  let mensaje = ""

  if (x > 10) mensaje = "Es mayor a 10"
  else mensaje = "Es menor o igual a 10"

  return (
    <div>
      <h2>Decisiones</h2>
      <p>Valor: {x}</p>
      <p>Resultado: {mensaje}</p>
    </div>
  )
}
