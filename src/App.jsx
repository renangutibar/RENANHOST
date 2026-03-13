import { useEffect, useState } from "react";

function getImgurDirectUrl(url) {
  if (!url) return "";
  if (url.includes("i.imgur.com")) return url;
  const match = url.match(/imgur\.com\/([a-zA-Z0-9]+)$/);
  if (match) return `https://i.imgur.com/${match[1]}.jpeg`;
  return url;
}

function App() {
  const [produtos, setProdutos] = useState([]);
  const [busca, setBusca] = useState("");

  useEffect(() => {
    fetch("https://docs.google.com/spreadsheets/d/1ZK-WyAHvnJGCPHcMXi2Z500SSFIp9n_Wp7QkfIfxMGo/gviz/tq?tqx=out:json&gid=0")
      .then(res => res.text())
      .then(text => {
        const json = JSON.parse(text.substring(47).slice(0, -2));
        const rows = json.table.rows;
        const dados = rows.map(row => ({
          id: row.c[0]?.v,
          nome: row.c[1]?.v,
          preco: row.c[2]?.v,
          descricao: row.c[3]?.v,
          imagem: getImgurDirectUrl(row.c[4]?.v),
          status: row.c[5]?.v,
          unidades: row.c[6]?.v
        }));
        setProdutos(dados);
      });
  }, []);

  const produtosFiltrados = busca === "" ? produtos : produtos.filter(p =>
    p.nome?.toLowerCase().includes(busca.toLowerCase())
  );

  return (
    <div style={{ textAlign: "center", fontFamily: "Arial, sans-serif" }}>

      <div style={{ display: "flex", alignItems: "center", justifyContent: "center" }}>
        <img src="https://i.imgur.com/ioUKdpR.jpeg" width="120" alt="decoração" />
        <h1 style={{ margin: "0 20px" }}>Catálogo de produtos</h1>
        <img src="https://i.imgur.com/ioUKdpR.jpeg" width="120" alt="decoração" />
      </div>

      <input
        type="text"
        placeholder="🔍 Pesquisar produto..."
        value={busca}
        onChange={e => setBusca(e.target.value)}
        style={{ width: "400px", padding: "10px", fontSize: "16px", borderRadius: "8px", border: "1px solid #ccc", margin: "16px 0" }}
      />

      {produtosFiltrados.map(produto => (
        <div key={produto.id} style={{ display: "flex", alignItems: "center", gap: "20px", margin: "20px auto", maxWidth: "700px", borderBottom: "1px solid #ccc", paddingBottom: "20px" }}>

          <img src={produto.imagem} width="180" height="180" alt={produto.nome} style={{ objectFit: "cover", borderRadius: "8px", flexShrink: 0 }} />

          <div style={{ textAlign: "left" }}>
            <h2 style={{ margin: "0 0 8px 0" }}>{produto.nome}</h2>
            <p style={{ margin: "4px 0" }}>
              {produto.status === "disponivel" ? <span>🟢 Disponível</span> : <span>🔴 Vendido</span>}
            </p>
            <p style={{ margin: "4px 0" }}>Preço: R$ {produto.preco}</p>
            <p style={{ margin: "4px 0" }}>Descrição: {produto.descricao}</p>
            <p style={{ margin: "4px 0" }}>Unidades: {produto.unidades}</p>

            
              <a href={`https://wa.me/5511972394745?text=Olá! Tenho interesse no produto: ${produto.nome} - R$ ${produto.preco}`} target="_blank" rel="noreferrer">
              <button style={{ marginTop: "10px", backgroundColor: "#25D366", color: "white", border: "none", padding: "10px 20px", borderRadius: "8px", cursor: "pointer", fontSize: "17px", fontWeight: "bold" }}>
                💬 Falar no WhatsApp
              </button>
            </a>
          </div>

        </div>
      ))}

    </div>
  );
}

export default App;