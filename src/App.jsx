import { BrowserRouter, Routes,Route } from "react-router-dom";
import Nav from "./Nav";
import Panier from "./Panier";
import Produits from "./Produits";

export default function App() {
    
  return (
    <BrowserRouter>
    <Nav />
    <Routes>
        <Route path="/" element={<Produits />} />
        <Route path="/panier" element={<Panier />} />
        <Route path="*" element={ <h1>Error</h1> } />
    </Routes>
    </BrowserRouter>
  )
}
