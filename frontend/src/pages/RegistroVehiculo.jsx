import { useState, useEffect } from "react";

function RegistroVehiculo() {
  const [patente, setPatente] = useState("");
  const [marca, setMarca] = useState("");
  const [modelo, setModelo] = useState("");
  const [anio, setAnio] = useState("");
  const [conductor, setConductor] = useState("");
  const [rut, setRut] = useState("");

  const [vehiculos, setVehiculos] = useState([]);

  useEffect(() => {
    cargarVehiculos();
  }, []);

  const cargarVehiculos = async () => {
    try {
      const respuesta = await fetch(
        "http://localhost:3000/vehiculos"
      );

      const datos = await respuesta.json();

      setVehiculos(datos);
    } catch (error) {
      console.error(error);
    }
  };

  const registrarVehiculo = async () => {
    const nuevoVehiculo = {
      patente,
      marca,
      modelo,
      anio,
      conductor,
      rut,
    };

    try {
      await fetch(
        "http://localhost:3000/vehiculos",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(nuevoVehiculo),
        }
      );

      await cargarVehiculos();

      setPatente("");
      setMarca("");
      setModelo("");
      setAnio("");
      setConductor("");
      setRut("");
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Registro de Vehículo</h1>

      <input
        type="text"
        placeholder="Patente"
        value={patente}
        onChange={(e) => setPatente(e.target.value)}
      />
      <br /><br />

      <input
        type="text"
        placeholder="Marca"
        value={marca}
        onChange={(e) => setMarca(e.target.value)}
      />
      <br /><br />

      <input
        type="text"
        placeholder="Modelo"
        value={modelo}
        onChange={(e) => setModelo(e.target.value)}
      />
      <br /><br />

      <input
        type="number"
        placeholder="Año"
        value={anio}
        onChange={(e) => setAnio(e.target.value)}
      />
      <br /><br />

      <input
        type="text"
        placeholder="Conductor"
        value={conductor}
        onChange={(e) => setConductor(e.target.value)}
      />
      <br /><br />

      <input
        type="text"
        placeholder="RUT"
        value={rut}
        onChange={(e) => setRut(e.target.value)}
      />
      <br /><br />

      <button onClick={registrarVehiculo}>
        Registrar Vehículo
      </button>

      <hr />

      <h2>Vehículos Registrados</h2>

      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>Patente</th>
            <th>Marca</th>
            <th>Modelo</th>
            <th>Año</th>
            <th>Conductor</th>
            <th>RUT</th>
          </tr>
        </thead>

        <tbody>
          {vehiculos.map((vehiculo, index) => (
            <tr key={index}>
              <td>{vehiculo.patente}</td>
              <td>{vehiculo.marca}</td>
              <td>{vehiculo.modelo}</td>
              <td>{vehiculo.anio}</td>
              <td>{vehiculo.conductor}</td>
              <td>{vehiculo.rut}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default RegistroVehiculo;