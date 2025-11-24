export function LoopsDemo() {
  const items = ["Mouse", "Teclado", "Pantalla", "Silla Gamer"]

  return (
    <div>
      <h2>Loops</h2>
      <ul>
        {items.map((item, i) => (
          <li key={i}>{item}</li>
        ))}
      </ul>
    </div>
  )
}
