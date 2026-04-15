import { CardProduto } from "./components/CardProduto"
import { InputPesquisa } from "./components/InputPesquisa"
import type { ProdutoType } from "./util/ProdutoType"
import { useEffect, useState } from "react"

// URL da API - vem das variáveis de ambiente ou localhost
const apiUrl = import.meta.env.VITE_API_URL ?? 'http://localhost:3000'

// Página inicial - exibe lista de produtos
export default function App() {
    // Array de produtos carregados da API
    const [produtos, setProdutos] = useState<ProdutoType[]>([])

    // Carrega todos os produtos quando a page abre
    useEffect(() => {
        async function buscaDados() {
            // Busca produtos da API
            const response = await fetch(`${apiUrl}/produtos`)
            const dados = await response.json()
            // Salva no estado
            setProdutos(dados)
        }
        buscaDados()
    }, [])

    // Transforma array de produtos em componentes visuais
    const listaProdutos = produtos.map( produto => (
        <CardProduto data={produto} key={produto.id} />
    ))

    // Estilo do fundo preto
    const estiloFundo = () => ({
        backgroundColor: "black",
    })

    return (
        <div style={estiloFundo()}>
          {/* Barra de pesquisa para filtrar produtos */}
          <InputPesquisa setProdutos={setProdutos} />
          
          <div className=" max-w-7xl mx-auto text-center">
            {/* Título e boas-vindas */}
            <h1 className=" bg-blue-100 rounded-1xl m-40 mx-2 mt-0 mb-20  p-15 px-1 text-4xl font-extrabold leading-none tracking-tight text-gray-900 md:text-5xl lg:text-6xl">
                Bem-vindo ao <span className="underline underline-offset-3 decoration-8 decoration-purple-100  dark:decoration-purple-500">CardápioDinâmico</span>
                <br />
                <span className="text-3xl px-4 font-light leading-tight text-gray-900 dark:black">
                    Faça seu pedido
                </span>
            </h1>
            
            {/* Grid responsivo com cards de produtos */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                {listaProdutos}
            </div>
          </div>
        </div>
    )
}