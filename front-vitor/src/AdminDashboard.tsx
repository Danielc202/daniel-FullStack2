import React, { useEffect, useState } from "react";
import axios from "axios";

//sorte !!

function AdminDashboard() {
  const [produtos, setProdutos] = useState([]);

  // Carregar produtos do backend
  useEffect(() => {
    axios.get("http://localhost:3000/produtos")
      .then(response => setProdutos(response.data))
      .catch(error => console.error(error));
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h1>Painel do Administrador</h1>
      <h2>Seus Produtos</h2>

      {produtos.length === 0 ? (
        <p>Nenhum produto cadastrado ainda.</p>
      ) : (
        <ul>
          {produtos.map(produto => (
            <li key={produto.id}>
              <strong>{produto.nome}</strong> - R$ {produto.preco}
            </li>
          ))}
        </ul>
      )}

      <button 
        onClick={() => window.location.href="/cadastro-produto"}
        style={{ marginTop: "20px", padding: "10px 15px" }}
      >
        Adicionar Novo Produto
      </button>
    </div>
  );
}

export default AdminDashboard;
