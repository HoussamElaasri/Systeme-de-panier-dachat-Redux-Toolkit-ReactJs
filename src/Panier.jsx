import { useDispatch, useSelector } from "react-redux";
import { modifier, supprimer, appliquerCode } from "./cartSlice";
import { useState } from "react";

export default function Panier() {
  const { items, discount } = useSelector(s => s)
  const dispatch = useDispatch()
  const [code, setCode] = useState("")

  const total = items.reduce((t, p) => t + p.prix * p.qte, 0)
  const totalFinal = total - (total * discount) / 100

  return (
    <div>
      <h2>Panier</h2>
      {items.map(p => (
        <div key={p.id}>
          {p.nom} - {p.prix}$ x{" "}
          <input
            type="number"
            value={p.qte}
            onChange={e => dispatch(modifier({ id: p.id, qte: +e.target.value }))}
          />
          <button onClick={() => dispatch(supprimer(p.id))}>Suprime</button>
        </div>
      ))}

      <h3>Total: {totalFinal.toFixed(2)}$</h3>

      <input
        placeholder="promotion"
        onChange={e => setCode(e.target.value)}
      />
      <button onClick={() => dispatch(appliquerCode(code))}>appliquer</button>
    </div>
  )
}
