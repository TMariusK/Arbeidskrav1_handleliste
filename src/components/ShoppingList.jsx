export default function ShoppingList({ handleliste, setHandleliste }) {
  const toggleChecked = id => {
    setHandleliste(prev =>
      prev.map(item =>
        item.id === id
          ? { ...item, checked: !item.checked }
          : item
      )
    )
  }

  const updateAmount = (id, value) => {
    setHandleliste(prev =>
      prev.map(item =>
        item.id === id
          ? { ...item, amount: value }
          : item
      )
    )
  }

  return (
    <div>
      {handleliste.map(item => (
        <div key={item.id} className="item">
          <input
            type="checkbox"
            checked={item.checked}
            onChange={() => toggleChecked(item.id)}
          />

          <span className={item.checked ? "done" : ""}>
            {item.name}
          </span>

          <input
            type="number"
            min="1"
            value={item.amount}
            onChange={e =>
              updateAmount(item.id, Number(e.target.value))
            }
          />
        </div>
      ))}
    </div>
  )
}
