import { useEffect, useState } from "react";

function Reportes() {
  const [datos, setDatos] = useState([]);

  useEffect(() => {
    cargarDatos();
  }, []);

  const cargarDatos = async () => {
    try {
      const respuesta = await fetch(
        "http://localhost:3000/vehiculos"
      );

      const vehiculos =
        await respuesta.json();

      setDatos(vehiculos);
    } catch (error) {
      console.error(error);
    }
  };

  const total = datos.length;

  const pdiPendientes = datos.filter(
    (v) => v.estadoPDI === "Pendiente"
  ).length;

  const pdiAprobados = datos.filter(
    (v) => v.estadoPDI === "Aprobado"
  ).length;

  const pdiRechazados = datos.filter(
    (v) => v.estadoPDI === "Rechazado"
  ).length;

  const sagPendientes = datos.filter(
    (v) => v.estadoSAG === "Pendiente"
  ).length;

  const sagAprobados = datos.filter(
    (v) => v.estadoSAG === "Aprobado"
  ).length;

  const sagRechazados = datos.filter(
    (v) => v.estadoSAG === "Rechazado"
  ).length;

  return (
    <div style={{ padding: "25px" }}>
      <h1> Reportes</h1>

      <div style={card}>
        <h2>
           Vehículos Registrados:
          {total}
        </h2>
      </div>

      <div style={card}>
        <h2> Estado PDI</h2>

        <p> Pendientes: {pdiPendientes}</p>
        <p> Aprobados: {pdiAprobados}</p>
        <p> Rechazados: {pdiRechazados}</p>
      </div>

      <div style={card}>
        <h2> Estado SAG</h2>

        <p> Pendientes: {sagPendientes}</p>
        <p> Aprobados: {sagAprobados}</p>
        <p> Rechazados: {sagRechazados}</p>
      </div>
    </div>
  );
}

const card = {
  backgroundColor: "#1e293b",
  color: "white",
  padding: "20px",
  borderRadius: "12px",
  marginBottom: "20px",
};

export default Reportes;