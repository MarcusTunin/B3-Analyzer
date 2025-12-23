import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div style={{
      fontFamily: "Arial, sans-serif",
      background: "#f2f2f2",
      minHeight: "100vh",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      paddingTop: "60px"
    }}>
      <h1>Visualização de Dados Da Bolsa Nacional</h1>

      <Link to="/fundos" style={{ textDecoration: "none", color: "black" }}>
        <div style={{
          background: "white",
          padding: "20px",
          margin: "15px",
          borderRadius: "10px",
          width: "240px",
          textAlign: "center",
          boxShadow: "0px 4px 15px rgba(0,0,0,0.1)",
          cursor: "pointer",
          transition: "0.2s"
        }}>
          <h2>🏦 Fundos</h2>
          <p>Ver gráficos e dados de fundos</p>
        </div>
      </Link>

      <Link to="/acoes" style={{ textDecoration: "none", color: "black" }}>
        <div style={{
          background: "white",
          padding: "20px",
          margin: "15px",
          borderRadius: "10px",
          width: "240px",
          textAlign: "center",
          boxShadow: "0px 4px 15px rgba(0,0,0,0.1)",
          cursor: "pointer",
          transition: "0.2s"
        }}>
          <h2>📈 Ações</h2>
          <p>Ver gráficos e dados de açõess</p>
        </div>
      </Link>
    </div>
  );
}
