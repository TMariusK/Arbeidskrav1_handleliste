import { useState } from "react"

export default function AddForm({ setHandleliste }) {
  const [vare, setVare] = useState("")
  const [antall, setAntall] = useState("")

  const handleSubmit = e => {
    e.preventDefault()

    setHandleliste(prev => [
      ...prev,
      {
        id: crypto.randomUUID(),
        name: vare,
        amount: antall,
        checked: false
      }
    ])

    setVare("")
    setAntall(1)
  }

  return (
    <form onSubmit={handleSubmit}>
      <label>Vare</label>
      <input
        placeholder="Egg..."
        required
        value={vare}
        onChange={e => setVare(e.target.value)}
      />

      <label>Antall</label>
      <input
        type="number"
        min="1"
        value={antall}
        onChange={e => setAntall(Number(e.target.value))}
      />

      <button>Legg til vare</button>
    </form>
  )
}
