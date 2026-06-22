import { useEffect, useState } from "react";

function Tramites() {
  const [tramites, setTramites] = useState([]);
  const [busqueda, setBusqueda] = useState("");

  useEffect(() => {
    cargarTramites();

    const intervalo = setInterval(cargarTramites, 3000);

    return () => clearInterval(intervalo);
  }, []);

  const cargarTramites = async () => {
    try {
      const respuesta = await fetch("http://localhost:3000/tramites");
      const datos = await respuesta.json();
      setTramites(datos);
    } catch (error) {
      console.error(error);
    }
  };

  const tramitesFiltrados = tramites.filter(
    (tramite) =>
      tramite.patente?.toLowerCase().includes(busqueda.toLowerCase()) ||
      tramite.conductor?.toLowerCase().includes(busqueda.toLowerCase()) ||
      tramite.rut?.toLowerCase().includes(busqueda.toLowerCase()) ||
      tramite.estado?.toLowerCase().includes(busqueda.toLowerCase())
  );

  const totalTramites = tramites.length;

  const aprobados = tramites.filter(
    (tramite) => tramite.estado === "Aprobado"
  ).length;

  const rechazados = tramites.filter(
    (tramite) => tramite.estado === "Rechazado"
  ).length;

  const enRevision = tramites.filter(
    (tramite) => tramite.estado === "En revisión"
  ).length;

  const porcentajeAprobacion =
    totalTramites > 0 ? Math.round((aprobados / totalTramites) * 100) : 0;

  const colorEstado = (estado) => {
    if (estado === "Aprobado") {
      return "#22c55e";
    }

    if (estado === "Rechazado") {
      return "#ef4444";
    }

    return "#f59e0b";
  };

  return (
    <div style={contenedor}>
      <section style={header}>
        <div>
          <p style={etiqueta}>Seguimiento de flujo fronterizo</p>

          <h1 style={titulo}>Trámites Aduaneros</h1>

          <p style={subtitulo}>
            Visualización del estado actual de cada trámite asociado a un
            vehículo registrado en el sistema.
          </p>
        </div>

        <div style={resumenGrid}>
          <div style={resumen}>
            <p style={resumenLabel}>Total trámites</p>
            <h2 style={{ ...resumenNumero, color: "#38bdf8" }}>
              {totalTramites}
            </h2>
          </div>

          <div style={resumen}>
            <p style={resumenLabel}>Aprobados</p>
            <h2 style={{ ...resumenNumero, color: "#22c55e" }}>
              {aprobados}
            </h2>
          </div>

          <div style={resumen}>
            <p style={resumenLabel}>En revisión</p>
            <h2 style={{ ...resumenNumero, color: "#f59e0b" }}>
              {enRevision}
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
          <p style={etiqueta}>Indicador del proceso</p>
          <h2 style={panelTitulo}>Porcentaje de aprobación</h2>
          <p style={textoSecundario}>
            Relación entre trámites aprobados y el total registrado.
          </p>
        </div>

        <div style={indicadorDerecha}>
          <strong style={porcentaje}>{porcentajeAprobacion}%</strong>

          <div style={barraFondo}>
            <div
              style={{
                ...barraRelleno,
                width: `${porcentajeAprobacion}%`,
              }}
            />
          </div>
        </div>
      </section>

      <section style={panel}>
        <div style={panelHeader}>
          <div>
            <p style={etiqueta}>Listado de trámites</p>
            <h2 style={panelTitulo}>Estado de revisión</h2>
          </div>

          <input
            type="text"
            placeholder="Buscar por patente, conductor, RUT o estado..."
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
            style={buscador}
          />
        </div>

        <div style={tablaContenedor}>
          <table style={tabla}>
            <thead>
              <tr>
                <th style={th}>ID</th>
                <th style={th}>Patente</th>
                <th style={th}>Conductor</th>
                <th style={th}>RUT</th>
                <th style={th}>Vehículo</th>
                <th style={th}>PDI</th>
                <th style={th}>SAG</th>
                <th style={th}>Estado Final</th>
                <th style={th}>Fecha</th>
              </tr>
            </thead>

            <tbody>
              {tramitesFiltrados.map((tramite) => (
                <tr key={tramite.id}>
                  <td style={td}>TR-{tramite.id}</td>
                  <td style={td}>{tramite.patente}</td>
                  <td style={td}>{tramite.conductor}</td>
                  <td style={td}>{tramite.rut}</td>
                  <td style={td}>
                    {tramite.marca} {tramite.modelo}
                  </td>

                  <td style={td}>
                    <span
                      style={{
                        ...badge,
                        backgroundColor: colorEstado(tramite.estadoPDI),
                      }}
                    >
                      {tramite.estadoPDI}
                    </span>
                  </td>

                  <td style={td}>
                    <span
                      style={{
                        ...badge,
                        backgroundColor: colorEstado(tramite.estadoSAG),
                      }}
                    >
                      {tramite.estadoSAG}
                    </span>
                  </td>

                  <td style={td}>
                    <span
                      style={{
                        ...badge,
                        backgroundColor: colorEstado(tramite.estado),
                      }}
                    >
                      {tramite.estado}
                    </span>
                  </td>

                  <td style={td}>{tramite.fechaCreacion}</td>
                </tr>
              ))}

              {tramitesFiltrados.length === 0 && (
                <tr>
                  <td style={tdVacio} colSpan="9">
                    No existen trámites registrados o no hay coincidencias con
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
  color: "#22c55e",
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
  backgroundColor: "#22c55e",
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

export default Tramites;