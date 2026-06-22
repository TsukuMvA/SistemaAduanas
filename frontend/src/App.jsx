import { useState } from "react";
import Dashboard from "./pages/Dashboard";
import RegistroVehiculo from "./pages/RegistroVehiculo";
import Conductores from "./pages/Conductores";
import ValidacionPDI from "./pages/ValidacionPDI";
import ValidacionSAG from "./pages/ValidacionSAG";
import Tramites from "./pages/Tramites";
import Alertas from "./pages/Alertas";
import Login from "./pages/Login";

function App() {
  const [logueado, setLogueado] = useState(
    localStorage.getItem("logueado") === "true"
  );

  const [rol, setRol] = useState(localStorage.getItem("rol") || "");
  const [pagina, setPagina] = useState("dashboard");

  const iniciarSesion = (rolUsuario) => {
    localStorage.setItem("logueado", "true");
    localStorage.setItem("rol", rolUsuario);
    setRol(rolUsuario);
    setLogueado(true);
    setPagina("dashboard");
  };

  const cerrarSesion = () => {
    localStorage.removeItem("logueado");
    localStorage.removeItem("rol");
    setLogueado(false);
    setRol("");
    setPagina("dashboard");
  };

  const puedeVer = (seccion) => {
    if (rol === "admin") return true;

    if (rol === "pdi") {
      return ["dashboard", "pdi", "alertas"].includes(seccion);
    }

    if (rol === "sag") {
      return ["dashboard", "sag", "alertas"].includes(seccion);
    }

    if (rol === "aduana") {
      return [
        "dashboard",
        "vehiculos",
        "conductores",
        "tramites",
        "alertas",
      ].includes(seccion);
    }

    return false;
  };

  if (!logueado) {
    return <Login onLogin={iniciarSesion} />;
  }

  const botonStyle = {
    backgroundColor: "#2563eb",
    color: "white",
    border: "none",
    padding: "10px 18px",
    borderRadius: "8px",
    cursor: "pointer",
    fontSize: "15px",
    fontWeight: "bold",
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: "#0f172a",
        color: "white",
      }}
    >
      <header
        style={{
          backgroundColor: "#1e293b",
          padding: "20px",
          boxShadow: "0 2px 10px rgba(0,0,0,0.3)",
        }}
      >
        <h1
          style={{
            margin: 0,
            textAlign: "center",
            fontSize: "42px",
            lineHeight: "1.1",
          }}
        >
          Sistema de Gestión Aduanera Los Libertadores
        </h1>

        <p
          style={{
            textAlign: "center",
            color: "#94a3b8",
            marginTop: "10px",
            marginBottom: "0",
          }}
        >
          Rol activo: <strong>{rol.toUpperCase()}</strong>
        </p>

        <nav
          style={{
            display: "flex",
            justifyContent: "center",
            gap: "10px",
            marginTop: "20px",
            flexWrap: "wrap",
          }}
        >
          {puedeVer("dashboard") && (
            <button style={botonStyle} onClick={() => setPagina("dashboard")}>
              Dashboard
            </button>
          )}

          {puedeVer("vehiculos") && (
            <button style={botonStyle} onClick={() => setPagina("vehiculos")}>
              Vehículos
            </button>
          )}

          {puedeVer("conductores") && (
            <button style={botonStyle} onClick={() => setPagina("conductores")}>
              Conductores
            </button>
          )}

          {puedeVer("pdi") && (
            <button style={botonStyle} onClick={() => setPagina("pdi")}>
              Validación PDI
            </button>
          )}

          {puedeVer("sag") && (
            <button style={botonStyle} onClick={() => setPagina("sag")}>
              Validación SAG
            </button>
          )}

          {puedeVer("tramites") && (
            <button
              style={{ ...botonStyle, backgroundColor: "#7c3aed" }}
              onClick={() => setPagina("tramites")}
            >
              Trámites
            </button>
          )}

          {puedeVer("alertas") && (
            <button
              style={{
                ...botonStyle,
                backgroundColor: "#f59e0b",
                color: "#111827",
              }}
              onClick={() => setPagina("alertas")}
            >
              Alertas
            </button>
          )}

          <button
            style={{ ...botonStyle, backgroundColor: "#dc2626" }}
            onClick={cerrarSesion}
          >
            Cerrar Sesión
          </button>
        </nav>
      </header>

      <main style={{ maxWidth: "1600px", margin: "0 auto" }}>
        {pagina === "dashboard" && puedeVer("dashboard") && <Dashboard />}
        {pagina === "vehiculos" && puedeVer("vehiculos") && <RegistroVehiculo />}
        {pagina === "conductores" && puedeVer("conductores") && <Conductores />}
        {pagina === "pdi" && puedeVer("pdi") && <ValidacionPDI />}
        {pagina === "sag" && puedeVer("sag") && <ValidacionSAG />}
        {pagina === "tramites" && puedeVer("tramites") && <Tramites />}
        {pagina === "alertas" && puedeVer("alertas") && <Alertas />}
      </main>
    </div>
  );
}

export default App;