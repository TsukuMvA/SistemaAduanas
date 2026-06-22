import { useEffect, useState } from "react";

function Alertas() {
  const [tramites, setTramites] = useState([]);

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

  const eventos = tramites.filter(
    (tramite) =>
      tramite.estado === "Rechazado" ||
      tramite.estado === "Aprobado" ||
      tramite.estadoPDI === "Rechazado" ||
      tramite.estadoSAG === "Rechazado"
  );

  const alertasCriticas = eventos.filter(
    (tramite) =>
      tramite.estado === "Rechazado" ||
      tramite.estadoPDI === "Rechazado" ||
      tramite.estadoSAG === "Rechazado"
  );

  const tramitesLiberados = eventos.filter(
    (tramite) =>
      tramite.estado === "Aprobado" &&
      tramite.estadoPDI !== "Rechazado" &&
      tramite.estadoSAG !== "Rechazado"
  );

  const obtenerTipo = (tramite) => {
    if (
      tramite.estado === "Rechazado" ||
      tramite.estadoPDI === "Rechazado" ||
      tramite.estadoSAG === "Rechazado"
    ) {
      return {
        titulo: "Observación crítica",
        color: "#ef4444",
        mensaje:
          "El trámite presenta rechazo en una de las validaciones institucionales.",
      };
    }

    if (tramite.estado === "Aprobado") {
      return {
        titulo: "Trámite liberado",
        color: "#22c55e",
        mensaje:
          "El vehículo completó correctamente las validaciones PDI y SAG.",
      };
    }

    return {
      titulo: "En revisión",
      color: "#f59e0b",
      mensaje: "El trámite continúa pendiente de validación.",
    };
  };

  return (
    <div style={contenedor}>
      <section style={header}>
        <div>
          <p style={etiqueta}>Notificaciones en tiempo real</p>

          <h1 style={titulo}>Alertas Operacionales</h1>

          <p style={subtitulo}>
            Monitoreo de eventos relevantes durante el proceso de revisión
            fronteriza.
          </p>
        </div>

        <div style={resumenGrid}>
          <div style={resumen}>
            <p style={resumenLabel}>Alertas críticas</p>
            <h2 style={{ ...resumenNumero, color: "#ef4444" }}>
              {alertasCriticas.length}
            </h2>
          </div>

          <div style={resumen}>
            <p style={resumenLabel}>Trámites liberados</p>
            <h2 style={{ ...resumenNumero, color: "#22c55e" }}>
              {tramitesLiberados.length}
            </h2>
          </div>

          <div style={resumen}>
            <p style={resumenLabel}>Eventos totales</p>
            <h2 style={{ ...resumenNumero, color: "#38bdf8" }}>
              {eventos.length}
            </h2>
          </div>
        </div>
      </section>

      <section style={panel}>
        <h2 style={panelTitulo}>Eventos recientes</h2>

        {eventos.length === 0 && (
          <div style={sinAlertas}>
            No existen eventos relevantes en este momento.
          </div>
        )}

        {eventos.map((tramite) => {
          const tipo = obtenerTipo(tramite);

          return (
            <div
              key={tramite.id}
              style={{
                ...alerta,
                borderLeft: `5px solid ${tipo.color}`,
              }}
            >
              <div>
                <p style={alertaTitulo}>{tipo.titulo}</p>

                <p style={alertaTexto}>{tipo.mensaje}</p>

                <p style={detalle}>
                  Trámite TR-{tramite.id} | Patente {tramite.patente} |
                  Conductor {tramite.conductor}
                </p>
              </div>

              <span
                style={{
                  ...badge,
                  backgroundColor: tipo.color,
                }}
              >
                {tramite.estado}
              </span>
            </div>
          );
        })}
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
  gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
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

const panel = {
  background: "rgba(30,41,59,0.75)",
  backdropFilter: "blur(10px)",
  border: "1px solid rgba(255,255,255,0.08)",
  borderRadius: "18px",
  padding: "24px",
  boxShadow: "0 8px 24px rgba(0,0,0,0.4)",
};

const panelTitulo = {
  marginTop: 0,
  marginBottom: "20px",
};

const alerta = {
  display: "flex",
  justifyContent: "space-between",
  gap: "16px",
  alignItems: "center",
  backgroundColor: "rgba(15,23,42,0.85)",
  borderRadius: "14px",
  padding: "18px",
  marginBottom: "14px",
};

const alertaTitulo = {
  margin: 0,
  fontWeight: "bold",
  fontSize: "18px",
};

const alertaTexto = {
  color: "#cbd5e1",
  margin: "8px 0",
};

const detalle = {
  color: "#94a3b8",
  margin: 0,
  fontSize: "14px",
};

const badge = {
  color: "white",
  padding: "7px 12px",
  borderRadius: "999px",
  fontWeight: "bold",
  whiteSpace: "nowrap",
};

const sinAlertas = {
  backgroundColor: "rgba(15,23,42,0.85)",
  color: "#94a3b8",
  padding: "20px",
  borderRadius: "14px",
  textAlign: "center",
};

export default Alertas;