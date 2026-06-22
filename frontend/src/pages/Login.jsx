import { useState } from "react";

function Login({ onLogin }) {
  const [usuario, setUsuario] = useState("");
  const [password, setPassword] = useState("");

  const iniciarSesion = () => {
    let rol = "";

    if (usuario === "admin" && password === "1234") {
      rol = "admin";
    } else if (usuario === "pdi" && password === "1234") {
      rol = "pdi";
    } else if (usuario === "sag" && password === "1234") {
      rol = "sag";
    } else if (usuario === "aduana" && password === "1234") {
      rol = "aduana";
    } else {
      alert("Usuario o contraseña incorrectos");
      return;
    }

    localStorage.setItem("logueado", "true");
    localStorage.setItem("rol", rol);

    onLogin(rol);
  };

  return (
    <div style={contenedor}>
      <div style={overlay}>
        <div style={loginBox}>
          <p style={etiqueta}>
            República de Chile · Control Fronterizo
          </p>

          <h1 style={titulo}>Los Libertadores</h1>

          <p style={subtitulo}>
            Sistema integrado para la gestión, control y validación de vehículos,
            conductores y trámites fronterizos en el Complejo Los Libertadores.
          </p>

          <input
            type="text"
            placeholder="Usuario"
            value={usuario}
            onChange={(e) => setUsuario(e.target.value)}
            style={input}
          />

          <input
            type="password"
            placeholder="Contraseña"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={input}
          />

          <button onClick={iniciarSesion} style={boton}>
            Ingresar al Sistema
          </button>

          <div style={usuarios}>
            <p>Usuarios de prueba:</p>
            <p>admin / 1234</p>
            <p>pdi / 1234</p>
            <p>sag / 1234</p>
            <p>aduana / 1234</p>
          </div>
        </div>
      </div>
    </div>
  );
}

const contenedor = {
  minHeight: "100vh",
  backgroundImage:
    "linear-gradient(rgba(15,23,42,0.75), rgba(15,23,42,0.85)), url('/imagenes/fondo-aduana.jpg')",
  backgroundSize: "cover",
  backgroundPosition: "center",
  backgroundAttachment: "fixed",
};

const overlay = {
  minHeight: "100vh",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  padding: "20px",
};

const loginBox = {
  width: "100%",
  maxWidth: "450px",
  background: "rgba(15,23,42,0.75)",
  backdropFilter: "blur(12px)",
  border: "1px solid rgba(255,255,255,0.08)",
  borderRadius: "20px",
  padding: "40px",
  boxShadow: "0 10px 35px rgba(0,0,0,0.45)",
  textAlign: "center",
};

const etiqueta = {
  color: "#93c5fd",
  textTransform: "uppercase",
  letterSpacing: "2px",
  fontSize: "12px",
  marginBottom: "10px",
};

const titulo = {
  color: "white",
  margin: "0",
  fontSize: "36px",
};

const subtitulo = {
  color: "#cbd5e1",
  marginTop: "10px",
  marginBottom: "35px",
  lineHeight: "1.6",
  fontSize: "15px",
};

const input = {
  width: "100%",
  boxSizing: "border-box",
  padding: "14px",
  marginBottom: "15px",
  backgroundColor: "rgba(30,41,59,0.8)",
  color: "white",
  border: "1px solid rgba(255,255,255,0.08)",
  borderRadius: "10px",
  fontSize: "15px",
  outline: "none",
};

const boton = {
  width: "100%",
  padding: "14px",
  background: "linear-gradient(135deg,#2563eb,#1d4ed8)",
  color: "white",
  border: "none",
  borderRadius: "10px",
  fontWeight: "bold",
  fontSize: "15px",
  cursor: "pointer",
  marginTop: "10px",
};

const usuarios = {
  color: "#94a3b8",
  marginTop: "25px",
  fontSize: "13px",
  textAlign: "left",
  backgroundColor: "rgba(15,23,42,0.7)",
  padding: "15px",
  borderRadius: "10px",
  border: "1px solid rgba(255,255,255,0.08)",
};



export default Login;