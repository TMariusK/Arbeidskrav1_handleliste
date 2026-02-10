import { useState } from "react"
import AddForm from "./components/AddForm"
import ShoppingList from "./components/ShoppingList"
import "./App.css"
import "./style/shoppingcard.css"

export default function App() {
  const [handleliste, setHandleliste] = useState([
    {
      id: crypto.randomUUID(),
      name: "Egg",
      amount: 1,
      checked: true
    },
    {
      id: crypto.randomUUID(),
      name: "Melk",
      amount: 2,
      checked: false
    }
  ])

  return (
    <main>
      <h1>Handleliste</h1>
      <AddForm setHandleliste={setHandleliste} />
      <ShoppingList
        handleliste={handleliste}
        setHandleliste={setHandleliste}
      />
    </main>
  )
}
