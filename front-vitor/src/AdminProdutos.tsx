import { useEffect, useState } from "react"
import { useForm } from "react-hook-form"
import { toast } from "sonner"
import type { ProdutoType } from "./util/ProdutoType"
import type { RestauranteType } from "./util/RestauranteType"

// URL da API - vem das variáveis de ambiente ou usa localhost
const apiUrl = import.meta.env.VITE_API_URL ?? 'http://localhost:3000'

// Lista de tipos de produto disponíveis
const TIPOS_PRODUTO = [
  "SALGADA",
  "DOCE",
  "ALCOOL",
  "REFRI",
  "AGUA",
  "SUCO",
] as const

type TipoProduto = (typeof TIPOS_PRODUTO)[number]

// Tipo para os dados do formulário
type Inputs = {
  descricao: string
  preco: string
  foto: string
  ingredientes: string
  Tipo: TipoProduto
  tempoPreparo: string
  status: boolean
  restauranteId: string
}

// Painel administrativo para gerenciar produtos
export default function AdminProdutos() {
  // Estados para controlar dados da página
  const [produtos, setProdutos] = useState<ProdutoType[]>([])
  const [restaurantes, setRestaurantes] = useState<RestauranteType[]>([])
  const [loading, setLoading] = useState(true)
  const [formSubmitting, setFormSubmitting] = useState(false)
  const [deletingId, setDeletingId] = useState<number | null>(null)

  // Formulário para cadastro de produtos
  const { register, handleSubmit, reset } = useForm<Inputs>({
    defaultValues: {
      descricao: "",
      preco: "",
      foto: "",
      ingredientes: "",
      Tipo: "SALGADA",
      tempoPreparo: "0",
      status: true,
      restauranteId: "",
    }
  })

  // Ao carregar a página, busca produtos e restaurantes
  useEffect(() => {
    fetchProdutos()
    fetchRestaurantes()
  }, [])

  // Busca todos os produtos da API
  async function fetchProdutos() {
    setLoading(true)
    try {
      const response = await fetch(`${apiUrl}/produtos`)
      const data = await response.json()
      setProdutos(data)
    } catch (error) {
      console.error("Erro ao buscar produtos:", error)
      toast.error("Não foi possível carregar os produtos")
    } finally {
      setLoading(false)
    }
  }

  // Busca todos os restaurantes para o seletor
  async function fetchRestaurantes() {
    try {
      const response = await fetch(`${apiUrl}/restaurantes`)
      const data = await response.json()
      setRestaurantes(data)
    } catch (error) {
      console.error("Erro ao carregar restaurantes:", error)
      toast.error("Não foi possível carregar os restaurantes")
    }
  }

  // Submete o formulário para criar um novo produto
  async function onSubmit(data: Inputs) {
    // Valida se selecionou restaurante
    if (!data.restauranteId) {
      toast.error("Selecione um restaurante para o produto.")
      return
    }

    setFormSubmitting(true)

    // Prepara os dados para enviar à API
    const body = {
      descricao: data.descricao,
      preco: Number(data.preco),
      foto: data.foto,
      ingredientes: data.ingredientes || null,
      Tipo: data.Tipo,
      tempoPreparo: data.tempoPreparo === "" ? null : Number(data.tempoPreparo),
      status: data.status,
      restauranteId: Number(data.restauranteId),
    }

    try {
      // Envia produto para API
      const response = await fetch(`${apiUrl}/produtos`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      })

      if (response.ok) {
        // Sucesso - limpa formulário e atualiza lista
        toast.success("Produto cadastrado com sucesso!")
        reset({
          descricao: "",
          preco: "",
          foto: "",
          ingredientes: "",
          Tipo: "SALGADA",
          tempoPreparo: "0",
          status: true,
          restauranteId: "",
        })
        fetchProdutos()
      } else {
        // Erro da API
        const error = await response.json()
        toast.error(error.erro || error.message || "Erro ao cadastrar produto")
      }
    } catch (error) {
      console.error("Erro ao cadastrar produto:", error)
      toast.error("Erro de conexão ao cadastrar produto")
    } finally {
      setFormSubmitting(false)
    }
  }

  // Deleta um produto após confirmação
  async function handleDelete(id: number) {
    // Pede confirmação do usuário
    const confirmDelete = window.confirm("Deseja realmente excluir este produto?")
    if (!confirmDelete) return

    setDeletingId(id)
    try {
      // Envia requisição de deleção
      const response = await fetch(`${apiUrl}/produtos/${id}`, {
        method: "DELETE",
      })

      if (response.ok) {
        toast.success("Produto excluído com sucesso!")
        fetchProdutos()
      } else {
        toast.error("Falha ao excluir o produto")
      }
    } catch (error) {
      console.error("Erro ao excluir produto:", error)
      toast.error("Não foi possível excluir o produto")
    } finally {
      setDeletingId(null)
    }
  }

  return (
    <section className="bg-slate-50 min-h-screen py-10">
      <div className="max-w-7xl mx-auto px-4">
        <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <h1 className="text-4xl font-bold text-slate-900">Painel de Administrador</h1>
            <p className="mt-2 text-slate-600">Gerencie produtos, adicione novos itens e exclua produtos cadastrados.</p>
          </div>
        </div>

        <div className="grid gap-8 lg:grid-cols-[1.6fr_1fr]">
          <div className="space-y-4">
            <div className="rounded-3xl bg-white p-6 shadow-sm">
              <div className="mb-6 flex items-center justify-between gap-3">
                <div>
                  <h2 className="text-2xl font-semibold text-slate-900">Produtos cadastrados</h2>
                  <p className="text-sm text-slate-500">Confira todos os produtos disponíveis no cardápio.</p>
                </div>
                <button
                  type="button"
                  onClick={fetchProdutos}
                  className="rounded-full bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-700"
                >
                  Atualizar lista
                </button>
              </div>

              {loading ? (
                <div className="rounded-2xl bg-slate-100 p-6 text-slate-700">Carregando produtos...</div>
              ) : produtos.length === 0 ? (
                <div className="rounded-2xl bg-slate-100 p-6 text-slate-700">Nenhum produto cadastrado.</div>
              ) : (
                <div className="space-y-4">
                  {produtos.map((produto) => (
                    <div key={produto.id} className="flex flex-col gap-4 rounded-3xl border border-slate-200 bg-slate-50 p-4 md:flex-row md:items-center md:justify-between">
                      <div className="flex items-start gap-4">
                        <img src={produto.foto} alt={produto.descricao} className="h-24 w-24 rounded-3xl object-cover" />
                        <div className="min-w-0">
                          <h3 className="text-lg font-semibold text-slate-900">{produto.descricao}</h3>
                          <p className="text-sm text-slate-600">{produto.Tipo} • {produto.restaurante?.nome}</p>
                          <p className="mt-1 text-sm text-slate-600">R$ {produto.preco.toFixed(2)}{produto.tempoPreparo ? ` • ${produto.tempoPreparo} min` : ""}</p>
                          {produto.ingredientes ? <p className="mt-2 text-sm text-slate-500">{produto.ingredientes}</p> : null}
                        </div>
                      </div>
                      <div className="flex flex-wrap gap-3">
                        <button
                          type="button"
                          onClick={() => handleDelete(produto.id)}
                          disabled={deletingId === produto.id}
                          className="rounded-full bg-red-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-red-700 disabled:cursor-not-allowed disabled:bg-red-300"
                        >
                          {deletingId === produto.id ? "Excluindo..." : "Excluir"}
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="rounded-3xl bg-white p-6 shadow-sm">
            <h2 className="text-2xl font-semibold text-slate-900">Cadastrar novo produto</h2>
            <p className="mt-2 text-sm text-slate-500">Adicione um item ao cardápio diretamente pelo painel administrativo.</p>

            <form onSubmit={handleSubmit(onSubmit)} className="mt-6 space-y-4">
              <div>
                <label htmlFor="descricao" className="mb-2 block text-sm font-medium text-slate-700">Descrição</label>
                <input
                  id="descricao"
                  type="text"
                  required
                  className="w-full rounded-2xl border border-slate-200 bg-slate-50 p-3 text-slate-900 outline-none focus:border-slate-400"
                  {...register("descricao")}
                />
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <label htmlFor="preco" className="mb-2 block text-sm font-medium text-slate-700">Preço</label>
                  <input
                    id="preco"
                    type="number"
                    step="0.01"
                    min="0"
                    required
                    className="w-full rounded-2xl border border-slate-200 bg-slate-50 p-3 text-slate-900 outline-none focus:border-slate-400"
                    {...register("preco")}
                  />
                </div>
                <div>
                  <label htmlFor="tempoPreparo" className="mb-2 block text-sm font-medium text-slate-700">Tempo preparo (min)</label>
                  <input
                    id="tempoPreparo"
                    type="number"
                    min="0"
                    className="w-full rounded-2xl border border-slate-200 bg-slate-50 p-3 text-slate-900 outline-none focus:border-slate-400"
                    {...register("tempoPreparo")}
                  />
                </div>
              </div>

              <div>
                <label htmlFor="foto" className="mb-2 block text-sm font-medium text-slate-700">URL da foto</label>
                <input
                  id="foto"
                  type="url"
                  required
                  className="w-full rounded-2xl border border-slate-200 bg-slate-50 p-3 text-slate-900 outline-none focus:border-slate-400"
                  {...register("foto")}
                />
              </div>

              <div>
                <label htmlFor="ingredientes" className="mb-2 block text-sm font-medium text-slate-700">Ingredientes</label>
                <textarea
                  id="ingredientes"
                  rows={3}
                  className="w-full rounded-2xl border border-slate-200 bg-slate-50 p-3 text-slate-900 outline-none focus:border-slate-400"
                  placeholder="Opcional: tomate, queijo, etc."
                  {...register("ingredientes")}
                />
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <label htmlFor="Tipo" className="mb-2 block text-sm font-medium text-slate-700">Tipo de produto</label>
                  <select
                    id="Tipo"
                    className="w-full rounded-2xl border border-slate-200 bg-slate-50 p-3 text-slate-900 outline-none focus:border-slate-400"
                    {...register("Tipo")}
                  >
                    {TIPOS_PRODUTO.map((tipo) => (
                      <option key={tipo} value={tipo}>{tipo}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="restauranteId" className="mb-2 block text-sm font-medium text-slate-700">Restaurante</label>
                  <select
                    id="restauranteId"
                    required
                    className="w-full rounded-2xl border border-slate-200 bg-slate-50 p-3 text-slate-900 outline-none focus:border-slate-400"
                    {...register("restauranteId")}
                  >
                    <option value="">Selecione um restaurante</option>
                    {restaurantes.map((restaurante) => (
                      <option key={restaurante.id} value={String(restaurante.id)}>{restaurante.nome}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <input
                  id="status"
                  type="checkbox"
                  className="h-4 w-4 rounded border-slate-300 text-slate-900 focus:ring-slate-500"
                  {...register("status")}
                />
                <label htmlFor="status" className="text-sm font-medium text-slate-700">Produto ativo</label>
              </div>

              <button
                type="submit"
                disabled={formSubmitting}
                className="w-full rounded-2xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-700 disabled:cursor-not-allowed disabled:bg-slate-400"
              >
                {formSubmitting ? "Cadastrando..." : "Cadastrar produto"}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
