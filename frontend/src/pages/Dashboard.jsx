import { useEffect, useState } from "react";

function Dashboard() {
  const [vehiculos, setVehiculos] = useState([]);
  const [tramites, setTramites] = useState([]);
  const [hora, setHora] = useState(new Date().toLocaleTimeString());

  useEffect(() => {
    cargarDatos();

    const intervaloDatos = setInterval(cargarDatos, 3000);

    const intervaloHora = setInterval(() => {
      setHora(new Date().toLocaleTimeString());
    }, 1000);

    return () => {
      clearInterval(intervaloDatos);
      clearInterval(intervaloHora);
    };
  }, []);

  const cargarDatos = async () => {
    try {
      const respuestaVehiculos = await fetch("http://localhost:3000/vehiculos");
      const datosVehiculos = await respuestaVehiculos.json();
      setVehiculos(datosVehiculos);

      const respuestaTramites = await fetch("http://localhost:3000/tramites");
      const datosTramites = await respuestaTramites.json();
      setTramites(datosTramites);
    } catch (error) {
      console.error(error);
    }
  };

  const totalVehiculos = vehiculos.length;

  const tramitesAprobados = tramites.filter(
    (t) => t.estado === "Aprobado"
  ).length;

  const tramitesRechazados = tramites.filter(
    (t) => t.estado === "Rechazado"
  ).length;

  const tramitesRevision = tramites.filter(
    (t) => t.estado === "En revisión"
  ).length;

  const eficiencia =
    tramites.length > 0
      ? Math.round((tramitesAprobados / tramites.length) * 100)
      : 0;

  const flujo =
    tramitesRevision >= 20
      ? "Crítico"
      : tramitesRevision >= 10
      ? "Alto"
      : tramitesRevision >= 5
      ? "Moderado"
      : "Bajo";

  const colorFlujo =
    flujo === "Crítico"
      ? "#ef4444"
      : flujo === "Alto"
      ? "#f97316"
      : flujo === "Moderado"
      ? "#f59e0b"
      : "#22c55e";

  const ultimosTramites = [...tramites].slice(0, 5);

  return (
    <div style={contenedor}>
      <section style={header}>
        <div>
          <p style={etiqueta}>Centro de operaciones fronterizas</p>

          <h1 style={titulo}>Sistema Aduanero Los Libertadores</h1>

          <p style={subtitulo}>
            Monitoreo del flujo vehicular, validaciones institucionales y
            estado operacional del paso fronterizo.
          </p>
        </div>

        <div style={estadoHeader}>
          <p style={estadoLabel}>Flujo actual</p>
          <h2 style={{ ...estadoTexto, color: colorFlujo }}>{flujo}</h2>
          <p style={fechaTexto}>{new Date().toLocaleDateString()} | {hora}</p>
        </div>
      </section>

      <section style={gridKpi}>
        <Kpi titulo="Vehículos registrados" valor={totalVehiculos} color="#3b82f6" />
        <Kpi titulo="En revisión" valor={tramitesRevision} color="#f59e0b" />
        <Kpi titulo="Trámites aprobados" valor={tramitesAprobados} color="#22c55e" />
        <Kpi titulo="Trámites rechazados" valor={tramitesRechazados} color="#ef4444" />
      </section>

      <section style={gridPrincipal}>
        <div style={panel}>
          <p style={etiqueta}>Indicador operativo</p>
          <h2 style={panelTitulo}>Eficiencia del proceso</h2>

          <div style={porcentajeGrande}>{eficiencia}%</div>

          <div style={barraFondo}>
            <div
              style={{
                ...barraRelleno,
                width: `${eficiencia}%`,
                backgroundColor: "#22c55e",
              }}
            />
          </div>

          <p style={textoSecundario}>
            Porcentaje de trámites finalizados correctamente sobre el total
            registrado.
          </p>
        </div>

        <div style={panel}>
          <p style={etiqueta}>Carga operacional</p>
          <h2 style={panelTitulo}>Estado del flujo fronterizo</h2>

          <div style={flujoBox}>
            <span>Estado actual</span>
            <strong style={{ color: colorFlujo }}>{flujo}</strong>
          </div>

          <div style={filaDato}>
            <span>Trámites pendientes</span>
            <strong>{tramitesRevision}</strong>
          </div>

          <div style={filaDato}>
            <span>Trámites finalizados</span>
            <strong>{tramitesAprobados + tramitesRechazados}</strong>
          </div>

          <div style={filaDato}>
            <span>Total de trámites</span>
            <strong>{tramites.length}</strong>
          </div>
        </div>
      </section>

      <section style={panel}>
        <p style={etiqueta}>Actividad reciente</p>
        <h2 style={panelTitulo}>Últimos trámites registrados</h2>

        <div style={tablaContenedor}>
          <table style={tabla}>
            <thead>
              <tr>
                <th style={th}>ID</th>
                <th style={th}>Patente</th>
                <th style={th}>Conductor</th>
                <th style={th}>PDI</th>
                <th style={th}>SAG</th>
                <th style={th}>Estado final</th>
              </tr>
            </thead>

            <tbody>
              {ultimosTramites.map((tramite) => (
                <tr key={tramite.id}>
                  <td style={td}>TR-{tramite.id}</td>
                  <td style={td}>{tramite.patente}</td>
                  <td style={td}>{tramite.conductor}</td>
                  <td style={td}>
                    <Estado estado={tramite.estadoPDI} />
                  </td>
                  <td style={td}>
                    <Estado estado={tramite.estadoSAG} />
                  </td>
                  <td style={td}>
                    <Estado estado={tramite.estado} />
                  </td>
                </tr>
              ))}

              {ultimosTramites.length === 0 && (
                <tr>
                  <td style={tdVacio} colSpan="6">
                    No existen trámites registrados.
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

function Kpi({ titulo, valor, color }) {
  return (
    <div style={{ ...cardKpi, borderTop: `4px solid ${color}` }}>
      <p style={kpiTitulo}>{titulo}</p>
      <h2 style={{ ...kpiValor, color }}>{valor}</h2>
    </div>
  );
}

function Estado({ estado }) {
  const color =
    estado === "Aprobado"
      ? "#22c55e"
      : estado === "Rechazado"
      ? "#ef4444"
      : "#f59e0b";

  return <span style={{ color, fontWeight: "bold" }}>{estado}</span>;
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
  fontSize: "38px",
};

const subtitulo = {
  color: "#cbd5e1",
  maxWidth: "680px",
  margin: 0,
};

const estadoHeader = {
  background: "rgba(15,23,42,0.75)",
  border: "1px solid rgba(255,255,255,0.08)",
  borderRadius: "16px",
  padding: "18px",
  minWidth: "260px",
};

const estadoLabel = {
  color: "#94a3b8",
  margin: 0,
};

const estadoTexto = {
  margin: "8px 0",
};

const fechaTexto = {
  margin: 0,
  color: "#cbd5e1",
};

const gridKpi = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))",
  gap: "18px",
  marginBottom: "24px",
};

const cardKpi = {
  background: "rgba(30,41,59,0.75)",
  backdropFilter: "blur(10px)",
  border: "1px solid rgba(255,255,255,0.08)",
  borderRadius: "16px",
  padding: "22px",
  boxShadow: "0 8px 24px rgba(0,0,0,0.4)",
};

const kpiTitulo = {
  color: "#cbd5e1",
  margin: 0,
};

const kpiValor = {
  fontSize: "46px",
  margin: "10px 0 0",
};

const gridPrincipal = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit,minmax(320px,1fr))",
  gap: "20px",
  marginBottom: "24px",
};

const panel = {
  background: "rgba(30,41,59,0.75)",
  backdropFilter: "blur(10px)",
  border: "1px solid rgba(255,255,255,0.08)",
  borderRadius: "18px",
  padding: "24px",
  boxShadow: "0 8px 24px rgba(0,0,0,0.4)",
};

const panelTitulo = {
  margin: "6px 0 18px",
};

const porcentajeGrande = {
  fontSize: "64px",
  fontWeight: "bold",
  color: "#22c55e",
  marginBottom: "12px",
};

const barraFondo = {
  height: "14px",
  backgroundColor: "#334155",
  borderRadius: "999px",
  overflow: "hidden",
};

const barraRelleno = {
  height: "100%",
  borderRadius: "999px",
  transition: "width 0.4s ease",
};

const textoSecundario = {
  color: "#94a3b8",
  marginTop: "15px",
};

const flujoBox = {
  display: "flex",
  justifyContent: "space-between",
  padding: "14px",
  backgroundColor: "rgba(15,23,42,0.75)",
  borderRadius: "12px",
  marginBottom: "14px",
};

const filaDato = {
  display: "flex",
  justifyContent: "space-between",
  padding: "10px 0",
  borderBottom: "1px solid rgba(255,255,255,0.08)",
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
  padding: "12px",
  textAlign: "left",
};

const td = {
  padding: "12px",
  borderBottom: "1px solid rgba(255,255,255,0.08)",
  color: "#e2e8f0",
};

const tdVacio = {
  padding: "20px",
  color: "#94a3b8",
  textAlign: "center",
};

export default Dashboard;