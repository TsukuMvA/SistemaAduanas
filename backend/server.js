const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

const vehiculos = [
  {
    patente: "AB1234",
    marca: "Toyota",
    estadoPDI: "Pendiente",
  },
  {
    patente: "CD5678",
    marca: "Kia",
    estadoPDI: "Pendiente",
  },
];

app.get("/", (req, res) => {
  res.send("Servidor funcionando");
});

app.get("/vehiculos", (req, res) => {
  res.json(vehiculos);
});

app.post("/vehiculos", (req, res) => {
  const nuevoVehiculo = {
    ...req.body,
    estadoPDI: "Pendiente",
  };

  vehiculos.push(nuevoVehiculo);

  res.json({
    mensaje: "Vehículo registrado correctamente",
    vehiculo: nuevoVehiculo,
  });
});

app.listen(3000, () => {
  console.log("Servidor ejecutándose en puerto 3000");
});