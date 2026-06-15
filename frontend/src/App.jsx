import { useState } from "react";
import Dashboard from "./pages/Dashboard";
import RegistroVehiculo from "./pages/RegistroVehiculo";
import ValidacionPDI from "./pages/ValidacionPDI";

function App() {
  const [pagina, setPagina] = useState("dashboard");

  return (
    <div>
      <nav
        style={{
          padding: "15px",
          borderBottom: "1px solid black",
          marginBottom: "20px",
        }}
      >
        <button onClick={() => setPagina("dashboard")}>
          Dashboard
        </button>

        <button
          onClick={() => setPagina("vehiculos")}
          style={{ marginLeft: "10px" }}
        >
          Vehículos
        </button>

        <button
          onClick={() => setPagina("pdi")}
          style={{ marginLeft: "10px" }}
        >
          Validación PDI
        </button>
      </nav>

      {pagina === "dashboard" && (
        <Dashboard />
      )}

      {pagina === "vehiculos" && (
        <RegistroVehiculo />
      )}

      {pagina === "pdi" && (
        <ValidacionPDI />
      )}
    </div>
  );
}

export default App;