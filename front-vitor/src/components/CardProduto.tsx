// Hook para navegar entre páginas
import { useNavigate } from "react-router-dom"
// Tipo que descreve um produto
import type { ProdutoType } from "../util/ProdutoType";
// Estado global do cliente autenticado
import { useClienteStore } from "../context/ClienteContext";

// Card que mostra um produto - clicável para ver detalhes ou fazer pedido
export function CardProduto({data}: {readonly data: ProdutoType}){
    // Para redirecionar quando clicar
    const navigate = useNavigate();
    // Verifica se o usuário está logado
    const { cliente } = useClienteStore();

    // Quando clica em "Ver Detalhes"
    const handleVerDetalhes = () => {
        // Se estiver logado, vai para página de detalhes e pedido
        if (cliente.email) {
            navigate(`/detalhes/${data.id}`);
        } else {
            // Se não estiver, vai para login primeiro
            navigate('/login');
        }
    };

    // Renderiza o card do produto
    return (
        <div className="p-2 max-w-sm bg-white border border-gray-200 shadow-sm dark:bg-black dark:border-gray-700 h-full flex flex-col">
            {/* Nome do restaurante no topo */}
            <h5 className="mb-2 text-5xl font-bold tracking-tight text-sky-200">
                    {data.restaurante.nome} 
            </h5>
            
            {/* Imagem do produto */}
            <img className="rounded-t-lg w-full h-48 object-cover" src={data.foto} alt="Foto" />
            
            {/* Informações principais */}
            <div className="p-10">
                
                {/* Nome/descrição do produto */}
                <h5 className="mb-15 leading-tight font-mono  text-4xl font-bold tracking-tight text-white">
                    {data.descricao} 
                </h5>
                
                {/* Preço formatado em Real */}
                <p className="mb-3 font-extrabold text-gray-700 dark:text-gray-400">
                    preco R$: {Number(data.preco).toLocaleString("pt-br", {
                        minimumFractionDigits: 2
                    })}
                </p>
                
                {/* Restaurant associado ao produto */}
                <p className="mb-3 font-normal text-gray-700 dark:text-gray-400">
                    <span className="font-bold">Restaurante:</span> {data.restaurante.nome}
                </p>
                
                {/* Lista de ingredientes */}
                <p className="mb-3 font-normal text-gray-700 dark:text-gray-400">
                    <span className="font-bold">Ingredientes:</span> {data.ingredientes}
                </p>
                
                {/* Categoria (entrada, prato principal, sobremesa, etc) */}
                <p className="mb-3 font-normal text-gray-700 dark:text-gray-400">
                    <span className="font-bold">Tipo:</span> {data.Tipo}
                </p>
                
                {/* Quanto tempo demora para preparar */}
                <p className="mb-3 font-normal text-gray-700 dark:text-gray-400">
                    <span className="font-bold">Tempo de preparo:</span> {`${data.tempoPreparo} minutos`}
                </p>
                
                {/* Botão para ir para página de pedido */}
                <button onClick={handleVerDetalhes} className="inline-flex items-center px-3 py-2 text-sm font-medium text-center text-white bg-yellow-100 rounded-lg hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 dark:bg-yellow-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800">
                    Ver Detalhes
                    <svg className="rtl:rotate-180 w-3.5 h-3.5 ms-2" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 14 10">
                        <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M1 5h12m0 0L9 1m4 4L9 9"></path>
                    </svg>
                </button>
            </div>
        </div>
    )
}