import { useDispatch } from "react-redux";
import { ajouter } from "./cartSlice";

export default function Produits() {
  const dispatch = useDispatch();
  const produits = [
    { id: 1, nom: "test", prix: 2 },]

  return (
    <div>
      <h2>Produits</h2>
      {produits.map(p => (
        <div key={p.id}>
          {p.nom} - {p.prix}$
          <button onClick={() => dispatch(ajouter(p))}>ajouter</button>
        </div>
      ))}
    </div>
  )
}
