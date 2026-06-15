import { useEffect, useState } from "react";

function ValidacionPDI() {
  const [vehiculos, setVehiculos] = useState([]);

  useEffect(() => {
    cargarVehiculos();
  }, []);

  const cargarVehiculos = async () => {
    const respuesta = await fetch(
      "http://localhost:3000/vehiculos"
    );

    const datos = await respuesta.json();

    setVehiculos(datos);
  };

  const cambiarEstado = (index, nuevoEstado) => {
    const copia = [...vehiculos];

    copia[index].estadoPDI = nuevoEstado;

    setVehiculos(copia);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Validación PDI</h1>

      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>Patente</th>
            <th>Marca</th>
            <th>Estado PDI</th>
            <th>Acciones</th>
          </tr>
        </thead>

        <tbody>
          {vehiculos.map((vehiculo, index) => (
            <tr key={index}>
              <td>{vehiculo.patente}</td>
              <td>{vehiculo.marca}</td>
              <td>{vehiculo.estadoPDI}</td>

              <td>
                <button
                  onClick={() =>
                    cambiarEstado(index, "Aprobado")
                  }
                >
                  Aprobar
                </button>

                <button
                  onClick={() =>
                    cambiarEstado(index, "Rechazado")
                  }
                  style={{ marginLeft: "10px" }}
                >
                  Rechazar
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default ValidacionPDI;