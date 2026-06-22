const express = require("express");
const cors = require("cors");
const sqlite3 = require("sqlite3").verbose();

const app = express();

app.use(cors());
app.use(express.json());

const db = new sqlite3.Database("./aduanas.db", (error) => {
  if (error) {
    console.error("Error al conectar con la base de datos", error);
  } else {
    console.log("Base de datos conectada correctamente");
  }
});

db.run(`
  CREATE TABLE IF NOT EXISTS vehiculos (
    patente TEXT PRIMARY KEY,
    marca TEXT NOT NULL,
    modelo TEXT,
    anio TEXT,
    conductor TEXT,
    rut TEXT,
    estadoPDI TEXT DEFAULT 'Pendiente',
    estadoSAG TEXT DEFAULT 'Pendiente'
  )
`);

db.run(`
  CREATE TABLE IF NOT EXISTS tramites (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    patente TEXT NOT NULL,
    conductor TEXT,
    rut TEXT,
    estado TEXT DEFAULT 'En revisión',
    fechaCreacion TEXT DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (patente) REFERENCES vehiculos(patente)
  )
`);

app.get("/", (req, res) => {
  res.send("Servidor funcionando con SQLite");
});

app.get("/vehiculos", (req, res) => {
  db.all("SELECT * FROM vehiculos", [], (error, filas) => {
    if (error) {
      return res.status(500).json({
        mensaje: "Error al obtener vehículos",
      });
    }

    res.json(filas);
  });
});

app.post("/vehiculos", (req, res) => {
  const { patente, marca, modelo, anio, conductor, rut } = req.body;

  db.run(
    `
    INSERT INTO vehiculos
    (patente, marca, modelo, anio, conductor, rut, estadoPDI, estadoSAG)
    VALUES (?, ?, ?, ?, ?, ?, 'Pendiente', 'Pendiente')
    `,
    [patente, marca, modelo, anio, conductor, rut],
    function (error) {
      if (error) {
        return res.status(400).json({
          mensaje: "No se pudo registrar el vehículo",
        });
      }

      db.run(
        `
        INSERT INTO tramites
        (patente, conductor, rut, estado)
        VALUES (?, ?, ?, 'En revisión')
        `,
        [patente, conductor, rut],
        function (errorTramite) {
          if (errorTramite) {
            return res.status(400).json({
              mensaje: "Vehículo registrado, pero no se pudo crear el trámite",
            });
          }

          res.json({
            mensaje: "Vehículo y trámite registrados correctamente",
          });
        }
      );
    }
  );
});

app.put("/vehiculos/:patente", (req, res) => {
  const patenteOriginal = req.params.patente;
  const { patente, marca, modelo, anio, conductor, rut } = req.body;

  db.run(
    `
    UPDATE vehiculos
    SET patente = ?, marca = ?, modelo = ?, anio = ?, conductor = ?, rut = ?
    WHERE patente = ?
    `,
    [patente, marca, modelo, anio, conductor, rut, patenteOriginal],
    function (error) {
      if (error) {
        return res.status(400).json({
          mensaje: "Error al actualizar vehículo",
        });
      }

      db.run(
        `
        UPDATE tramites
        SET patente = ?, conductor = ?, rut = ?
        WHERE patente = ?
        `,
        [patente, conductor, rut, patenteOriginal],
        function () {
          res.json({
            mensaje: "Vehículo actualizado correctamente",
          });
        }
      );
    }
  );
});

app.put("/vehiculos/:patente/pdi", (req, res) => {
  const patente = req.params.patente;
  const { estado } = req.body;

  db.run(
    `
    UPDATE vehiculos
    SET estadoPDI = ?
    WHERE patente = ?
    `,
    [estado, patente],
    function (error) {
      if (error) {
        return res.status(400).json({
          mensaje: "Error al actualizar estado PDI",
        });
      }

      actualizarEstadoTramite(patente);

      res.json({
        mensaje: "Estado PDI actualizado",
      });
    }
  );
});

app.put("/vehiculos/:patente/sag", (req, res) => {
  const patente = req.params.patente;
  const { estado } = req.body;

  db.run(
    `
    UPDATE vehiculos
    SET estadoSAG = ?
    WHERE patente = ?
    `,
    [estado, patente],
    function (error) {
      if (error) {
        return res.status(400).json({
          mensaje: "Error al actualizar estado SAG",
        });
      }

      actualizarEstadoTramite(patente);

      res.json({
        mensaje: "Estado SAG actualizado",
      });
    }
  );
});

app.delete("/vehiculos/:patente", (req, res) => {
  const patente = req.params.patente;

  db.run("DELETE FROM tramites WHERE patente = ?", [patente], function () {
    db.run("DELETE FROM vehiculos WHERE patente = ?", [patente], function (error) {
      if (error) {
        return res.status(400).json({
          mensaje: "Error al eliminar vehículo",
        });
      }

      res.json({
        mensaje: "Vehículo y trámite eliminados correctamente",
      });
    });
  });
});

app.get("/tramites", (req, res) => {
  db.all(
    `
    SELECT 
      tramites.id,
      tramites.patente,
      tramites.conductor,
      tramites.rut,
      tramites.estado,
      tramites.fechaCreacion,
      vehiculos.marca,
      vehiculos.modelo,
      vehiculos.estadoPDI,
      vehiculos.estadoSAG
    FROM tramites
    INNER JOIN vehiculos
    ON tramites.patente = vehiculos.patente
    ORDER BY tramites.id DESC
    `,
    [],
    (error, filas) => {
      if (error) {
        return res.status(500).json({
          mensaje: "Error al obtener trámites",
        });
      }

      res.json(filas);
    }
  );
});

app.get("/tramites/:id", (req, res) => {
  const id = req.params.id;

  db.get(
    `
    SELECT 
      tramites.id,
      tramites.patente,
      tramites.conductor,
      tramites.rut,
      tramites.estado,
      tramites.fechaCreacion,
      vehiculos.marca,
      vehiculos.modelo,
      vehiculos.estadoPDI,
      vehiculos.estadoSAG
    FROM tramites
    INNER JOIN vehiculos
    ON tramites.patente = vehiculos.patente
    WHERE tramites.id = ?
    `,
    [id],
    (error, fila) => {
      if (error) {
        return res.status(500).json({
          mensaje: "Error al obtener trámite",
        });
      }

      if (!fila) {
        return res.status(404).json({
          mensaje: "Trámite no encontrado",
        });
      }

      res.json(fila);
    }
  );
});

function actualizarEstadoTramite(patente) {
  db.get(
    "SELECT estadoPDI, estadoSAG FROM vehiculos WHERE patente = ?",
    [patente],
    (error, vehiculo) => {
      if (error || !vehiculo) {
        return;
      }

      let estadoFinal = "En revisión";

      if (
        vehiculo.estadoPDI === "Rechazado" ||
        vehiculo.estadoSAG === "Rechazado"
      ) {
        estadoFinal = "Rechazado";
      } else if (
        vehiculo.estadoPDI === "Aprobado" &&
        vehiculo.estadoSAG === "Aprobado"
      ) {
        estadoFinal = "Aprobado";
      }

      db.run("UPDATE tramites SET estado = ? WHERE patente = ?", [
        estadoFinal,
        patente,
      ]);
    }
  );
}

app.listen(3000, () => {
  console.log("Servidor ejecutándose en puerto 3000");
});