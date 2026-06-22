import { useEffect, useState } from "react";

function Conductores() {
  const [vehiculos, setVehiculos] = useState([]);
  const [busqueda, setBusqueda] = useState("");

  useEffect(() => {
    cargarVehiculos();
  }, []);

  const cargarVehiculos = async () => {
    try {
      const respuesta = await fetch("http://localhost:3000/vehiculos");
      const datos = await respuesta.json();
      setVehiculos(datos);
    } catch (error) {
      console.error("Error al cargar conductores:", error);
    }
  };

  const conductores = vehiculos.filter(
    (vehiculo) => vehiculo.conductor && vehiculo.rut
  );

  const conductoresFiltrados = conductores.filter(
    (vehiculo) =>
      vehiculo.conductor.toLowerCase().includes(busqueda.toLowerCase()) ||
      vehiculo.rut.toLowerCase().includes(busqueda.toLowerCase()) ||
      vehiculo.patente.toLowerCase().includes(busqueda.toLowerCase())
  );

  const totalConductores = conductores.length;

  const aprobados = conductores.filter(
    (vehiculo) =>
      vehiculo.estadoPDI === "Aprobado" && vehiculo.estadoSAG === "Aprobado"
  ).length;

  const pendientes = conductores.filter(
    (vehiculo) =>
      vehiculo.estadoPDI === "Pendiente" || vehiculo.estadoSAG === "Pendiente"
  ).length;

  const rechazados = conductores.filter(
    (vehiculo) =>
      vehiculo.estadoPDI === "Rechazado" || vehiculo.estadoSAG === "Rechazado"
  ).length;

  const obtenerEstadoGeneral = (vehiculo) => {
    if (vehiculo.estadoPDI === "Rechazado" || vehiculo.estadoSAG === "Rechazado") {
      return "Observado";
    }

    if (vehiculo.estadoPDI === "Aprobado" && vehiculo.estadoSAG === "Aprobado") {
      return "Autorizado";
    }

    return "En revisión";
  };

  const colorEstado = (estado) => {
    if (estado === "Autorizado") return "#22c55e";
    if (estado === "Observado") return "#ef4444";
    return "#f59e0b";
  };

  return (
    <div style={{ padding: "30px" }}>
      <h1 style={{ marginBottom: "10px" }}>Conductores</h1>

      <p style={{ color: "#94a3b8", marginBottom: "25px" }}>
        Control de conductores asociados a vehículos registrados en el sistema.
      </p>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: "20px",
          marginBottom: "25px",
        }}
      >
        <div style={cardStyle}>
          <h3>Total conductores</h3>
          <p style={numeroStyle}>{totalConductores}</p>
        </div>

        <div style={cardStyle}>
          <h3>Autorizados</h3>
          <p style={{ ...numeroStyle, color: "#22c55e" }}>{aprobados}</p>
        </div>

        <div style={cardStyle}>
          <h3>En revisión</h3>
          <p style={{ ...numeroStyle, color: "#f59e0b" }}>{pendientes}</p>
        </div>

        <div style={cardStyle}>
          <h3>Observados</h3>
          <p style={{ ...numeroStyle, color: "#ef4444" }}>{rechazados}</p>
        </div>
      </div>

      <div style={contenedorStyle}>
        <input
          type="text"
          placeholder="Buscar por nombre, RUT o patente..."
          value={busqueda}
          onChange={(e) => setBusqueda(e.target.value)}
          style={inputStyle}
        />

        <table style={tableStyle}>
          <thead>
            <tr style={{ backgroundColor: "#2563eb" }}>
              <th style={thStyle}>Conductor</th>
              <th style={thStyle}>RUT</th>
              <th style={thStyle}>Patente</th>
              <th style={thStyle}>Estado PDI</th>
              <th style={thStyle}>Estado SAG</th>
              <th style={thStyle}>Estado General</th>
            </tr>
          </thead>

          <tbody>
            {conductoresFiltrados.length === 0 ? (
              <tr>
                <td colSpan="6" style={tdStyle}>
                  No se encontraron conductores registrados.
                </td>
              </tr>
            ) : (
              conductoresFiltrados.map((vehiculo) => {
                const estadoGeneral = obtenerEstadoGeneral(vehiculo);

                return (
                  <tr key={vehiculo.patente} style={{ textAlign: "center" }}>
                    <td style={tdStyle}>{vehiculo.conductor}</td>
                    <td style={tdStyle}>{vehiculo.rut}</td>
                    <td style={tdStyle}>{vehiculo.patente}</td>
                    <td style={tdStyle}>{vehiculo.estadoPDI}</td>
                    <td style={tdStyle}>{vehiculo.estadoSAG}</td>
                    <td style={tdStyle}>
                      <span
                        style={{
                          backgroundColor: colorEstado(estadoGeneral),
                          color: "white",
                          padding: "6px 12px",
                          borderRadius: "999px",
                          fontWeight: "bold",
                        }}
                      >
                        {estadoGeneral}
                      </span>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

const cardStyle = {
  backgroundColor: "#1e293b",
  padding: "20px",
  borderRadius: "15px",
  border: "1px solid #334155",
};

const numeroStyle = {
  fontSize: "34px",
  fontWeight: "bold",
  margin: "10px 0 0",
};

const contenedorStyle = {
  backgroundColor: "#1e293b",
  padding: "25px",
  borderRadius: "15px",
  border: "1px solid #334155",
};

const inputStyle = {
  width: "100%",
  padding: "12px",
  borderRadius: "8px",
  border: "none",
  marginBottom: "20px",
  fontSize: "15px",
};

const tableStyle = {
  width: "100%",
  borderCollapse: "collapse",
  color: "white",
};

const thStyle = {
  padding: "12px",
};

const tdStyle = {
  padding: "12px",
  borderBottom: "1px solid #334155",
};

export default Conductores;