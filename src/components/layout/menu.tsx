import { NavLink } from "react-router-dom";

export function Menu(){
    return (
    <nav style={{ padding: 10, borderBottom: "1px solid #ccc" }}>
      <NavLink to="/transactions">Transações</NavLink>{" | "}
      <NavLink to="/persons">Pessoas</NavLink>{" | "}
      <NavLink to="/categories">Categorias</NavLink>{" | "}
      <NavLink to="/reports">Relatórios</NavLink>
    </nav>
  );
}