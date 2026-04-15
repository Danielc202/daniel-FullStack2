// Hooks do React
import { useEffect, useState } from "react"
// Tipo que descreve um produto
import type { ProdutoType } from "./ProdutoType"

// URL da API
const apiUrl = import.meta.env.VITE_API_URL ?? ""

// Componente Dashboard - mostra lista de produtos em forma de grid
export function Dashboard() {
  // Lista de produtos
  const [products, setProducts] = useState<ProdutoType[]>([])
  // Se está buscando dados
  const [loading, setLoading] = useState(true)
  // Se houve erro na busca
  const [error, setError] = useState<string | null>(null)

  // Busca todos os produtos da API
  const fetchProducts = async () => {
    try {
      setLoading(true)
      // Faz requisição para pegar produtos
      const res = await fetch(`${apiUrl}/produtos`)
      if (!res.ok) throw new Error("Erro ao buscar produtos")
      const data = await res.json()
      setProducts(data)
      setError(null)
    } catch (err) {
      // Se tiver erro, armazena a mensagem
      setError(err instanceof Error ? err.message : "Erro desconhecido")
    } finally {
      setLoading(false)
    }
  }

  // Busca produtos ao carregar
  useEffect(() => {
    fetchProducts()
  }, [])

  // Enquanto estiver carregando
  if (loading) return <div className="p-4">Carregando...</div>
  // Se houver erro
  if (error) return <div className="p-4 text-red-600">Erro: {error}</div>

  // Renderiza o dashboard
  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6">Dashboard de Produtos</h1>
      {/* Grid responsivo com os produtos */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {products.map((product) => (
          <div key={product.id} className="bg-white rounded-lg shadow p-4">
            {/* Imagem do produto */}
            <img src={product.foto} alt={product.descricao} className="w-full h-48 object-cover rounded mb-2" />
            {/* Nome/descrição */}
            <h2 className="font-semibold text-lg">{product.descricao}</h2>
            {/* Preço */}
            <p className="text-gray-600">R$ {Number(product.preco).toFixed(2)}</p>
            {/* Tipo/categoria */}
            <p className="text-sm text-gray-500">{product.Tipo}</p>
            {/* Tempo de preparo se existir */}
            {product.tempoPreparo && <p className="text-sm">Tempo: {product.tempoPreparo}min</p>}
          </div> 
        ))}
      </div>
    </div>
  )
}
