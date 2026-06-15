import { useEffect, useState } from "react";

function Dashboard() {
  const [totalVehiculos, setTotalVehiculos] = useState(0);

  useEffect(() => {
    cargarVehiculos();
  }, []);

  const cargarVehiculos = async () => {
    try {
      const respuesta = await fetch(
        "http://localhost:3000/vehiculos"
      );

      const datos = await respuesta.json();

      setTotalVehiculos(datos.length);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Sistema Aduanas Los Libertadores</h1>

      <h2>Dashboard</h2>

      <p>
        Vehículos registrados: <strong>{totalVehiculos}</strong>
      </p>
    </div>
  );
}

export default Dashboard;