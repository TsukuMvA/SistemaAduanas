import { useState, useEffect } from "react";

function RegistroVehiculo() {
  const [patente, setPatente] = useState("");
  const [marca, setMarca] = useState("");
  const [modelo, setModelo] = useState("");
  const [anio, setAnio] = useState("");
  const [conductor, setConductor] = useState("");
  const [rut, setRut] = useState("");

  const [editando, setEditando] = useState(false);
  const [patenteOriginal, setPatenteOriginal] = useState("");

  const [busqueda, setBusqueda] = useState("");
  const [vehiculos, setVehiculos] = useState([]);

  useEffect(() => {
    cargarVehiculos();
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

  const limpiarFormulario = () => {
    setPatente("");
    setMarca("");
    setModelo("");
    setAnio("");
    setConductor("");
    setRut("");
    setEditando(false);
    setPatenteOriginal("");
  };

  const registrarVehiculo = async () => {
    if (!patente || !marca || !modelo || !anio || !conductor || !rut) {
      alert("Complete todos los campos");
      return;
    }

    const vehiculo = {
      patente,
      marca,
      modelo,
      anio,
      conductor,
      rut,
    };

    try {
      if (editando) {
        await fetch(`http://localhost:3000/vehiculos/${patenteOriginal}`, {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(vehiculo),
        });
      } else {
        await fetch("http://localhost:3000/vehiculos", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(vehiculo),
        });
      }

      await cargarVehiculos();
      limpiarFormulario();
    } catch (error) {
      console.error(error);
    }
  };

  const editarVehiculo = (vehiculo) => {
    setPatente(vehiculo.patente);
    setMarca(vehiculo.marca);
    setModelo(vehiculo.modelo);
    setAnio(vehiculo.anio);
    setConductor(vehiculo.conductor);
    setRut(vehiculo.rut);
    setPatenteOriginal(vehiculo.patente);
    setEditando(true);
  };

  const eliminarVehiculo = async (patente) => {
    if (!window.confirm("¿Desea eliminar este vehículo?")) {
      return;
    }

    try {
      await fetch(`http://localhost:3000/vehiculos/${patente}`, {
        method: "DELETE",
      });

      await cargarVehiculos();
    } catch (error) {
      console.error(error);
    }
  };

  const vehiculosFiltrados = vehiculos.filter(
    (vehiculo) =>
      vehiculo.patente?.toLowerCase().includes(busqueda.toLowerCase()) ||
      vehiculo.marca?.toLowerCase().includes(busqueda.toLowerCase()) ||
      vehiculo.modelo?.toLowerCase().includes(busqueda.toLowerCase()) ||
      vehiculo.conductor?.toLowerCase().includes(busqueda.toLowerCase()) ||
      vehiculo.rut?.toLowerCase().includes(busqueda.toLowerCase())
  );

  return (
    <div style={contenedor}>
      <section style={header}>
        <div>
          <p style={etiqueta}>Módulo de registro vehicular</p>
          <h1 style={titulo}>Gestión de Vehículos</h1>
          <p style={subtitulo}>
            Registro, búsqueda, actualización y eliminación de vehículos
            asociados al flujo fronterizo.
          </p>
        </div>

        <div style={resumen}>
          <p style={resumenLabel}>Vehículos registrados</p>
          <h2 style={resumenNumero}>{vehiculos.length}</h2>
        </div>
      </section>

      <section style={panel}>
        <div style={panelHeader}>
          <div>
            <p style={etiqueta}>Formulario</p>
            <h2 style={panelTitulo}>
              {editando ? "Editar vehículo" : "Registrar nuevo vehículo"}
            </h2>
          </div>

          {editando && (
            <div style={modoEdicion}>
              Modo edición: {patenteOriginal}
            </div>
          )}
        </div>

        <div style={formGrid}>
          <input
            type="text"
            placeholder="Patente"
            value={patente}
            onChange={(e) => setPatente(e.target.value)}
            style={input}
          />

          <input
            type="text"
            placeholder="Marca"
            value={marca}
            onChange={(e) => setMarca(e.target.value)}
            style={input}
          />

          <input
            type="text"
            placeholder="Modelo"
            value={modelo}
            onChange={(e) => setModelo(e.target.value)}
            style={input}
          />

          <input
            type="number"
            placeholder="Año"
            value={anio}
            onChange={(e) => setAnio(e.target.value)}
            style={input}
          />

          <input
            type="text"
            placeholder="Conductor"
            value={conductor}
            onChange={(e) => setConductor(e.target.value)}
            style={input}
          />

          <input
            type="text"
            placeholder="RUT"
            value={rut}
            onChange={(e) => setRut(e.target.value)}
            style={input}
          />
        </div>

        <div style={botonera}>
          <button onClick={registrarVehiculo} style={botonPrincipal}>
            {editando ? "Guardar cambios" : "Registrar vehículo"}
          </button>

          {editando && (
            <button onClick={limpiarFormulario} style={botonSecundario}>
              Cancelar edición
            </button>
          )}
        </div>
      </section>

      <section style={panel}>
        <div style={panelHeader}>
          <div>
            <p style={etiqueta}>Listado operativo</p>
            <h2 style={panelTitulo}>Vehículos registrados</h2>
          </div>

          <input
            type="text"
            placeholder="Buscar por patente, conductor, marca, modelo o RUT..."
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
                <th style={th}>Año</th>
                <th style={th}>Conductor</th>
                <th style={th}>RUT</th>
                <th style={th}>Acciones</th>
              </tr>
            </thead>

            <tbody>
              {vehiculosFiltrados.map((vehiculo, index) => (
                <tr key={index}>
                  <td style={td}>{vehiculo.patente}</td>
                  <td style={td}>{vehiculo.marca}</td>
                  <td style={td}>{vehiculo.modelo}</td>
                  <td style={td}>{vehiculo.anio}</td>
                  <td style={td}>{vehiculo.conductor}</td>
                  <td style={td}>{vehiculo.rut}</td>

                  <td style={td}>
                    <button
                      onClick={() => editarVehiculo(vehiculo)}
                      style={botonEditar}
                    >
                      Editar
                    </button>

                    <button
                      onClick={() => eliminarVehiculo(vehiculo.patente)}
                      style={botonEliminar}
                    >
                      Eliminar
                    </button>
                  </td>
                </tr>
              ))}

              {vehiculosFiltrados.length === 0 && (
                <tr>
                  <td style={tdVacio} colSpan="7">
                    No se encontraron vehículos con los criterios de búsqueda.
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
  backgroundColor: "#0f172a",
  color: "#f8fafc",
};

const header = {
  display: "flex",
  justifyContent: "space-between",
  gap: "20px",
  flexWrap: "wrap",
  background: "linear-gradient(135deg,#1e3a8a,#0f172a)",
  border: "1px solid #334155",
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

const resumen = {
  backgroundColor: "rgba(15,23,42,0.7)",
  border: "1px solid #334155",
  borderRadius: "16px",
  padding: "18px",
  minWidth: "240px",
};

const resumenLabel = {
  color: "#cbd5e1",
  margin: 0,
};

const resumenNumero = {
  fontSize: "42px",
  color: "#3b82f6",
  margin: "8px 0 0",
};

const panel = {
  backgroundColor: "#1e293b",
  border: "1px solid #334155",
  borderRadius: "18px",
  padding: "24px",
  boxShadow: "0 8px 24px rgba(0,0,0,0.25)",
  marginBottom: "24px",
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

const modoEdicion = {
  backgroundColor: "#0f172a",
  border: "1px solid #f59e0b",
  color: "#f59e0b",
  borderRadius: "999px",
  padding: "8px 12px",
  fontSize: "13px",
  fontWeight: "bold",
};

const formGrid = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))",
  gap: "14px",
};

const input = {
  width: "100%",
  boxSizing: "border-box",
  backgroundColor: "#0f172a",
  color: "#f8fafc",
  border: "1px solid #334155",
  borderRadius: "10px",
  padding: "12px",
  outline: "none",
};

const botonera = {
  display: "flex",
  gap: "12px",
  marginTop: "18px",
  flexWrap: "wrap",
};

const botonPrincipal = {
  backgroundColor: "#2563eb",
  color: "white",
  border: "none",
  padding: "11px 16px",
  borderRadius: "10px",
  cursor: "pointer",
  fontWeight: "bold",
};

const botonSecundario = {
  backgroundColor: "#475569",
  color: "white",
  border: "none",
  padding: "11px 16px",
  borderRadius: "10px",
  cursor: "pointer",
  fontWeight: "bold",
};

const buscador = {
  minWidth: "320px",
  flex: 1,
  backgroundColor: "#0f172a",
  color: "#f8fafc",
  border: "1px solid #334155",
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
  backgroundColor: "#334155",
  color: "#f8fafc",
  padding: "13px",
  textAlign: "left",
  whiteSpace: "nowrap",
};

const td = {
  padding: "13px",
  borderBottom: "1px solid #334155",
  color: "#e2e8f0",
  whiteSpace: "nowrap",
};

const tdVacio = {
  padding: "20px",
  color: "#94a3b8",
  textAlign: "center",
};

const botonEditar = {
  backgroundColor: "#2563eb",
  color: "white",
  border: "none",
  padding: "8px 12px",
  borderRadius: "8px",
  cursor: "pointer",
  marginRight: "10px",
};

const botonEliminar = {
  backgroundColor: "#dc2626",
  color: "white",
  border: "none",
  padding: "8px 12px",
  borderRadius: "8px",
  cursor: "pointer",
};

export default RegistroVehiculo;