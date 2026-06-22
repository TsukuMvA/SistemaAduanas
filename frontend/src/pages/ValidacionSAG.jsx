import { useEffect, useState } from "react";

function ValidacionSAG() {
  const [vehiculos, setVehiculos] = useState([]);
  const [busqueda, setBusqueda] = useState("");

  useEffect(() => {
    cargarVehiculos();

    const intervalo = setInterval(cargarVehiculos, 3000);

    return () => clearInterval(intervalo);
  }, []);

  const cargarVehiculos = async () => {
    try {
      const respuesta = await fetch("http://localhost:3000/vehiculos");
      const datos = await respuesta.json();
      setVehiculos(datos);
    } catch (error) {
      console.error(error);
    }
  };

  const cambiarEstado = async (patente, nuevoEstado) => {
    try {
      await fetch(`http://localhost:3000/vehiculos/${patente}/sag`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          estado: nuevoEstado,
        }),
      });

      await cargarVehiculos();
    } catch (error) {
      console.error(error);
    }
  };

  const colorEstado = (estado) => {
    if (estado === "Aprobado") return "#22c55e";
    if (estado === "Rechazado") return "#ef4444";
    return "#f59e0b";
  };

  const vehiculosFiltrados = vehiculos.filter(
    (vehiculo) =>
      vehiculo.patente?.toLowerCase().includes(busqueda.toLowerCase()) ||
      vehiculo.conductor?.toLowerCase().includes(busqueda.toLowerCase()) ||
      vehiculo.rut?.toLowerCase().includes(busqueda.toLowerCase()) ||
      vehiculo.marca?.toLowerCase().includes(busqueda.toLowerCase()) ||
      vehiculo.modelo?.toLowerCase().includes(busqueda.toLowerCase())
  );

  const pendientes = vehiculos.filter((v) => v.estadoSAG === "Pendiente").length;
  const aprobados = vehiculos.filter((v) => v.estadoSAG === "Aprobado").length;
  const rechazados = vehiculos.filter((v) => v.estadoSAG === "Rechazado").length;

  const porcentajeRevision =
    vehiculos.length > 0
      ? Math.round(((aprobados + rechazados) / vehiculos.length) * 100)
      : 0;

  return (
    <div style={contenedor}>
      <section style={header}>
        <div>
          <p style={etiqueta}>Control sanitario y agrícola</p>

          <h1 style={titulo}>Validación SAG</h1>

          <p style={subtitulo}>
            Revisión sanitaria y agrícola asociada a vehículos, conductores y
            flujo fronterizo del sistema aduanero.
          </p>
        </div>

        <div style={resumenGrid}>
          <div style={resumen}>
            <p style={resumenLabel}>Total revisiones</p>
            <h2 style={{ ...resumenNumero, color: "#38bdf8" }}>
              {vehiculos.length}
            </h2>
          </div>

          <div style={resumen}>
            <p style={resumenLabel}>Pendientes</p>
            <h2 style={{ ...resumenNumero, color: "#f59e0b" }}>
              {pendientes}
            </h2>
          </div>

          <div style={resumen}>
            <p style={resumenLabel}>Aprobados</p>
            <h2 style={{ ...resumenNumero, color: "#22c55e" }}>
              {aprobados}
            </h2>
          </div>

          <div style={resumen}>
            <p style={resumenLabel}>Rechazados</p>
            <h2 style={{ ...resumenNumero, color: "#ef4444" }}>
              {rechazados}
            </h2>
          </div>
        </div>
      </section>

      <section style={panelIndicador}>
        <div>
          <p style={etiqueta}>Avance operativo</p>
          <h2 style={panelTitulo}>Revisiones procesadas</h2>
          <p style={textoSecundario}>
            Porcentaje de vehículos que ya fueron aprobados o rechazados por
            SAG.
          </p>
        </div>

        <div style={indicadorDerecha}>
          <strong style={porcentaje}>{porcentajeRevision}%</strong>

          <div style={barraFondo}>
            <div
              style={{
                ...barraRelleno,
                width: `${porcentajeRevision}%`,
              }}
            />
          </div>
        </div>
      </section>

      <section style={panel}>
        <div style={panelHeader}>
          <div>
            <p style={etiqueta}>Listado de revisión</p>
            <h2 style={panelTitulo}>Vehículos pendientes y revisados</h2>
          </div>

          <input
            type="text"
            placeholder="Buscar por patente, conductor, RUT, marca o modelo..."
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
            style={buscador}
          />
        </div>

        <div style={tablaContenedor}>
          <table style={tabla}>
            <thead>
              <tr>
                <th style={th}>Patente</th>
                <th style={th}>Marca</th>
                <th style={th}>Modelo</th>
                <th style={th}>Conductor</th>
                <th style={th}>RUT</th>
                <th style={th}>Estado SAG</th>
                <th style={th}>Acciones</th>
              </tr>
            </thead>

            <tbody>
              {vehiculosFiltrados.map((vehiculo) => (
                <tr key={vehiculo.patente}>
                  <td style={td}>{vehiculo.patente}</td>
                  <td style={td}>{vehiculo.marca}</td>
                  <td style={td}>{vehiculo.modelo}</td>
                  <td style={td}>{vehiculo.conductor}</td>
                  <td style={td}>{vehiculo.rut}</td>

                  <td style={td}>
                    <span
                      style={{
                        ...badge,
                        backgroundColor: colorEstado(vehiculo.estadoSAG),
                      }}
                    >
                      {vehiculo.estadoSAG}
                    </span>
                  </td>

                  <td style={td}>
                    <button
                      onClick={() => cambiarEstado(vehiculo.patente, "Aprobado")}
                      style={botonAprobar}
                    >
                      Aprobar
                    </button>

                    <button
                      onClick={() => cambiarEstado(vehiculo.patente, "Rechazado")}
                      style={botonRechazar}
                    >
                      Rechazar
                    </button>

                    <button
                      onClick={() => cambiarEstado(vehiculo.patente, "Pendiente")}
                      style={botonPendiente}
                    >
                      Pendiente
                    </button>

                    <button
                      onClick={() => {
                        let resultado = "";

                        if (vehiculo.estadoSAG === "Aprobado") {
                          resultado =
                            `INSPECCIÓN SAG\n\n` +
                            `Patente: ${vehiculo.patente}\n` +
                            `Conductor: ${vehiculo.conductor}\n\n` +
                            `Carga Declarada: Productos alimenticios procesados\n` +
                            `Resultado: SIN OBSERVACIONES\n` +
                            `Riesgo Sanitario: BAJO\n` +
                            `Estado: APROBADO`;
                        } else if (vehiculo.estadoSAG === "Rechazado") {
                          resultado =
                            `INSPECCIÓN SAG\n\n` +
                            `Patente: ${vehiculo.patente}\n` +
                            `Conductor: ${vehiculo.conductor}\n\n` +
                            `Carga Declarada: Productos agrícolas\n` +
                            `Resultado: OBSERVACIONES DETECTADAS\n` +
                            `Riesgo Sanitario: ALTO\n` +
                            `Estado: RECHAZADO`;
                        } else {
                          resultado =
                            `INSPECCIÓN SAG\n\n` +
                            `Patente: ${vehiculo.patente}\n` +
                            `Conductor: ${vehiculo.conductor}\n\n` +
                            `Estado: PENDIENTE DE INSPECCIÓN FÍSICA`;
                        }

                        alert(resultado);
                      }}
                      style={botonInspeccion}
                    >
                      Inspección SAG
                    </button>
                  </td>
                </tr>
              ))}

              {vehiculosFiltrados.length === 0 && (
                <tr>
                  <td style={tdVacio} colSpan="7">
                    No existen vehículos registrados o no hay coincidencias con
                    la búsqueda.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

const contenedor = {
  minHeight: "100vh",
  padding: "30px",
  color: "#f8fafc",
  backgroundImage:
    "linear-gradient(rgba(15,23,42,0.92), rgba(15,23,42,0.92)), url('/imagenes/fondo-aduana.jpg')",
  backgroundSize: "cover",
  backgroundPosition: "center",
  backgroundAttachment: "fixed",
};

const header = {
  display: "flex",
  justifyContent: "space-between",
  gap: "20px",
  flexWrap: "wrap",
  background:
    "linear-gradient(135deg, rgba(30,58,138,0.85), rgba(15,23,42,0.85))",
  backdropFilter: "blur(12px)",
  border: "1px solid rgba(255,255,255,0.08)",
  borderRadius: "20px",
  padding: "32px",
  marginBottom: "24px",
};

const etiqueta = {
  textTransform: "uppercase",
  letterSpacing: "1px",
  color: "#93c5fd",
  fontSize: "13px",
  margin: 0,
};

const titulo = {
  margin: "8px 0",
  fontSize: "36px",
};

const subtitulo = {
  color: "#cbd5e1",
  maxWidth: "680px",
  margin: 0,
};

const resumenGrid = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(170px, 1fr))",
  gap: "12px",
  minWidth: "520px",
};

const resumen = {
  background: "rgba(15,23,42,0.75)",
  border: "1px solid rgba(255,255,255,0.08)",
  borderRadius: "16px",
  padding: "18px",
};

const resumenLabel = {
  color: "#cbd5e1",
  margin: 0,
};

const resumenNumero = {
  fontSize: "38px",
  margin: "8px 0 0",
};

const panelIndicador = {
  display: "flex",
  justifyContent: "space-between",
  gap: "24px",
  alignItems: "center",
  flexWrap: "wrap",
  background: "rgba(30,41,59,0.75)",
  backdropFilter: "blur(10px)",
  border: "1px solid rgba(255,255,255,0.08)",
  borderRadius: "18px",
  padding: "24px",
  marginBottom: "24px",
  boxShadow: "0 8px 24px rgba(0,0,0,0.4)",
};

const indicadorDerecha = {
  minWidth: "300px",
  flex: 1,
};

const porcentaje = {
  display: "block",
  textAlign: "right",
  fontSize: "42px",
  color: "#38bdf8",
  marginBottom: "10px",
};

const barraFondo = {
  width: "100%",
  height: "14px",
  backgroundColor: "#334155",
  borderRadius: "999px",
  overflow: "hidden",
};

const barraRelleno = {
  height: "100%",
  backgroundColor: "#38bdf8",
  borderRadius: "999px",
  transition: "width 0.4s ease",
};

const panel = {
  background: "rgba(30,41,59,0.75)",
  backdropFilter: "blur(10px)",
  border: "1px solid rgba(255,255,255,0.08)",
  borderRadius: "18px",
  padding: "24px",
  boxShadow: "0 8px 24px rgba(0,0,0,0.4)",
};

const panelHeader = {
  display: "flex",
  justifyContent: "space-between",
  gap: "16px",
  alignItems: "center",
  flexWrap: "wrap",
  marginBottom: "20px",
};

const panelTitulo = {
  margin: "6px 0 0",
};

const textoSecundario = {
  color: "#94a3b8",
  margin: "6px 0 0",
};

const buscador = {
  minWidth: "320px",
  flex: 1,
  backgroundColor: "rgba(15,23,42,0.85)",
  color: "#f8fafc",
  border: "1px solid rgba(255,255,255,0.08)",
  borderRadius: "10px",
  padding: "12px",
  outline: "none",
};

const tablaContenedor = {
  overflowX: "auto",
};

const tabla = {
  width: "100%",
  borderCollapse: "collapse",
};

const th = {
  backgroundColor: "rgba(51,65,85,0.85)",
  color: "#f8fafc",
  padding: "13px",
  textAlign: "left",
  whiteSpace: "nowrap",
};

const td = {
  padding: "13px",
  borderBottom: "1px solid rgba(255,255,255,0.08)",
  color: "#e2e8f0",
  whiteSpace: "nowrap",
};

const tdVacio = {
  padding: "20px",
  color: "#94a3b8",
  textAlign: "center",
};

const badge = {
  color: "white",
  padding: "6px 12px",
  borderRadius: "999px",
  fontWeight: "bold",
  fontSize: "13px",
};

const botonAprobar = {
  backgroundColor: "#22c55e",
  color: "white",
  border: "none",
  padding: "8px 12px",
  borderRadius: "8px",
  cursor: "pointer",
  fontWeight: "bold",
  marginRight: "8px",
};

const botonRechazar = {
  backgroundColor: "#ef4444",
  color: "white",
  border: "none",
  padding: "8px 12px",
  borderRadius: "8px",
  cursor: "pointer",
  fontWeight: "bold",
  marginRight: "8px",
};

const botonPendiente = {
  backgroundColor: "#f59e0b",
  color: "#111827",
  border: "none",
  padding: "8px 12px",
  borderRadius: "8px",
  cursor: "pointer",
  fontWeight: "bold",
};

const botonInspeccion = {
  backgroundColor: "#06b6d4",
  color: "white",
  border: "none",
  padding: "8px 12px",
  borderRadius: "8px",
  cursor: "pointer",
  fontWeight: "bold",
  marginLeft: "8px",
};

export default ValidacionSAG;