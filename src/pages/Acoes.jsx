import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
// 1. Importa o componente de linha do wrapper
import { Line } from "react-chartjs-2"; 

// 2. Importa componentes do Material UI para o Autocomplete
import TextField from '@mui/material/TextField';
import Autocomplete from '@mui/material/Autocomplete';

// 3. IMPORTAÇÃO E REGISTRO EXPLÍCITO DO CHART.JS
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

// O registro deve ser feito aqui, fora da função do componente:
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);
// FIM DO BLOCO DE REGISTRO
// ------------------------------------------------------------------

export default function Fundos() {
  const API =
    "https://script.google.com/macros/s/AKfycbx4BoR0x3vEm5deHH1GPZad_xjP9HBr5zh74SLU7nb3FgL7PRVFEo9Ht1xOWEPuhjqj/exec?tipo=acoes";

  const [dados, setDados] = useState([]);
  const [ticker, setTicker] = useState(null); // Inicializado como null para o Autocomplete
  const [chartData, setChartData] = useState(null); 

  // Efeito para carregar os dados
  useEffect(() => {
    async function carregar() {
      const resp = await fetch(API);
      const json = await resp.json();
      setDados(json);

      const primeiro = json[0]?.stock || null;
      setTicker(primeiro);
    }
    carregar();
  }, []);

  // Efeito para atualizar os dados do gráfico
  useEffect(() => {
    // Verifica se temos um ticker selecionado E dados carregados
    if (!ticker || dados.length === 0) {
      setChartData(null);
      return;
    }

    const filtrados = dados.filter((d) => d.stock === ticker);

    const labels = filtrados.map((d) => d.timestamp);
    const valores = filtrados.map((d) => d.close);

    const data = {
      labels,
      datasets: [
        {
          label: `Preço de fechamento (${ticker})`,
          data: valores,
          borderColor: "green",
          tension: 0.2,
        },
      ],
    };

    setChartData(data);
  }, [ticker, dados]);

  // Cria a lista de tickers únicos
  const tickers = [...new Set(dados.map((d) => d.stock))];

  // Opções do gráfico
  const options = {
    responsive: true,
    plugins: {
      legend: {
        position: 'top',
      },
    },
    scales: {
      y: {
        beginAtZero: false,
      },
    },
  };

  
  return (
    
    <div style={{width: "Auto", height: "100%", fontWeight: "bold", padding: "0px", background_Color: "blue"}}>
      <div style={{fontSize: "40px", color: "white",width: "100%", height: "70px", alignItems: "center", backgroundColor: "#40cfff", textAlign: "center", position: "static", justifyContent: "space-between", gap: "50px", display: "flex"}}>
        <span style={{textDecoration: "none", marginLeft: "50px"}}>B3 Analyzer</span>
        <Link style={{textDecoration: "none",color: "white", marginRight: "50px"}} to="/">Inicio</Link>
      </div>
              <h3>Selecionar ativo:</h3>

        {/* 4. Implementação do Autocomplete (substitui o <select>) */}
        <Autocomplete
          // O array de opções (seus tickers)
          options={tickers} 
          // Define o valor atual (o ticker selecionado)
          value={ticker} 
          // Lida com a mudança de seleção
          onChange={(event, newValue) => { 
            // newValue pode ser a string do ticker ou null
            setTicker(newValue); 
          }}
          // Configura como o valor selecionado é exibido
          getOptionLabel={(option) => option}
          // Define o estilo
          style={{ width: '100%', padding: '1px', marginBottom: '20px' }} 
          // Componente de entrada de texto (onde o usuário digita)
          renderInput={(params) => (
            <TextField 
              {...params} 
              label="Buscar Ticker" 
              variant="outlined" 
              size="small"
            />
          )}
        />


      <div style={{width: "100%", height: "auto", marginTop: "50px", gap: "20px", display: "flex"}}>
        <div style={{width: "200px", height: "100px", margin: "20px 20px 20px", borderStyle: "ridge", borderRadius: "10px", textAlign: "center"}} >
          <span>Preço Atual</span>
        </div>
                <div style={{width: "200px", height: "100px", margin: "20px 20px 20px", borderStyle: "ridge", borderRadius: "10px", textAlign: "center"}} >
          <span>P/VP</span>
        </div>
                <div style={{width: "200px", height: "100px", margin: "20px 20px 20px", borderStyle: "ridge", borderRadius: "10px", textAlign: "center"}} >
          <span>Variação semanal</span>
        </div>
                <div style={{width: "200px", height: "100px", margin: "20px 20px 20px", borderStyle: "ridge", borderRadius: "10px", textAlign: "center"}} >
          <span>Variação mensal</span>
        </div>
                <div style={{width: "200px", height: "100px", margin: "20px 20px 20px", borderStyle: "ridge", borderRadius: "10px", textAlign: "center"}} >
          <span>DY</span>
        </div>
                <div style={{width: "200px", height: "100px", margin: "20px 20px 20px", borderStyle: "ridge", borderRadius: "10px", textAlign: "center"}} >
          <span>Preço Meta</span>
        </div>
                <div style={{width: "200px", height: "100px", margin: "20px 20px 20px", borderStyle: "ridge", borderRadius: "10px", textAlign: "center"}} >
          <span>Check</span>
        </div>
      </div>
      <div style={{width: "50%", margin: "50px", padding: "1px", fontFamily: "Arial" }}>
        <h1 style={{textAlign: "center"}}>📈 Ações</h1>
        


        {/* ---------------------------------------------------- */}
      
        {/* 5. Renderiza o gráfico */}
        {chartData ? (
          <Line data={chartData} options={options} />
        ) : (
          <p>Carregando dados do gráfico</p>
        )}
      </div>
    </div>
  );
}