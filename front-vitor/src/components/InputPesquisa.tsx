// Gerencia dados de formulários
import { useForm } from "react-hook-form"
// Sistema de notificações para o usuário
import { toast } from "sonner"
// Tipo que descreve um produto
import type { ProdutoType } from "../util/ProdutoType"

// URL da API - vem das variáveis de ambiente ou usa localhost como padrão
const apiUrl = import.meta.env.VITE_API_URL ?? 'http://localhost:3000'

// Tipo para dados do formulário de pesquisa
type Inputs = {
    termo: string  // O que o usuário digita para buscar
}

// Props que o componente recebe
type InputPesquisaProps = {
    // Função para atualizar a lista de produtos na página inicial
    readonly setProdutos: React.Dispatch<React.SetStateAction<ProdutoType[]>>
}

// Componente de busca/pesquisa de produtos
export function InputPesquisa({setProdutos}: InputPesquisaProps) {
    // Setup do formulário com react-hook-form
    const { register, handleSubmit, reset } = useForm<Inputs>()

    // Quando o usuário faz uma busca
    async function enviaPesquisa(data: Inputs) {
        // Verifica se digitou pelo menos 2 caracteres
        if (data.termo.length < 2) {
            toast.error("Informe, no minimo, 2 caracteres")
            return
        }
        // Busca na API por produtos que correspondem ao termo
        const response = await fetch(`${apiUrl}/produtos/pesquisa/${data.termo}`)
        const dados = await response.json()
        // Mostra os resultados na tela
        setProdutos(dados)
    }

    // Quando clica em "Mostrar Destaques" - carrega todos os produtos novamente
    async function mostrarDestaques() {
        // Busca todos os produtos da API
        const response = await fetch(`${apiUrl}/produtos`)
        const dados = await response.json()
        // Limpa o campo de busca
        reset({ termo: ""})
        // Atualiza a lista com todos os produtos
        setProdutos(dados)
    }

    // Renderiza o componente
    return (
        <div className="flex p-4 mb-4 mx-auto max-w-5xl mt-3">
            {/* Formulário de pesquisa */}
            <form className="flex-1" onSubmit={handleSubmit(enviaPesquisa)}>
                <label htmlFor="default-search" className="mb-2 text-sm font-medium text-gray-900 sr-only dark:text-white">Search</label>
                <div className="relative">
                    {/* Ícone de lupa */}
                    <div className="absolute inset-y-0 start-0 flex items-center ps-3 pointer-events-none">
                        <svg className="w-4 h-4 text-gray-500 dark:text-gray-400" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 20 20">
                            <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="m19 19-4-4m0-7A7 7 0 1 1 1 8a7 7 0 0 1 14 0Z"></path>
                        </svg>
                    </div>
                    
                    {/* Campo de entrada para pesquisa */}
                    <input type="search" id="default-search" className="block w-full p-4 ps-10 text-sm text-gray-900 border border-gray-300 rounded-lg bg-gray-50 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white  dark:focus:ring-blue-500  dark:focus:border-blue-500"
                        placeholder="Informe descricao ou restaurante" required
                        {...register('termo')} />
                    
                    {/* Botão de pesquisa */}
                    <button type="submit" className="text-white absolute end-2.5 bottom-2.5 bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm px-4 py-2 dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800">
                        pesquisar
                    </button>
                </div>
            </form>
            
            {/* Botão para exibir todos os produtos (destaques) */}
            <button type="button" className="ms-3 mt-2 focus:outline-none text-white bg-purple-700 hover:bg-purple-800 focus:ring-4 focus:ring-purple-300 font-medium rounded-lg text-sm px-5 py-2.5 mb-2 dark:bg-purple-600 dark:hover:bg-purple-700 dark:focus:ring-purple-900"
                    onClick={mostrarDestaques}>
                Exibir Destaques
            </button>
        </div>
    )
}