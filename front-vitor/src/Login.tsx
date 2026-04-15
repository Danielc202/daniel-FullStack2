// Gerencia dados de formulários
import { useForm } from "react-hook-form";
// Para navegar e criar links entre páginas
import { useNavigate, Link } from "react-router-dom";
// Sistema de notificações
import { toast } from "sonner";
// Estado global do cliente (quem está logado)
import {useClienteStore} from "./context/ClienteContext"

// Tipo para dados do formulário de login
type Inputs = {
    email: string      // Email do usuário
    senha: string      // Senha do usuário
    manter: boolean    // Checkbox de "manter logado"
}

// URL da API - vem das variáveis de ambiente
const apiUrl = import.meta.env.VITE_API_URL

// Página de login - onde o usuário faz autenticação
export default function Login() {
    // Setup do formulário com react-hook-form
    const { register, handleSubmit } = useForm<Inputs>()
    // Para atualizar o estado global do cliente quando fizer login
    const { logaCliente } = useClienteStore()
    // Para redirecionar após login bem-sucedido
    const navigate = useNavigate()

    // Quando o usuário clica em "Entrar"
    async function verificaLogin(data: Inputs) {
        // Envia email e senha para a API validar
        const response = await
          fetch(`${apiUrl}/clientes/login`, {
            headers: {"Content-Type": "application/json"},
            method: "POST",
            body: JSON.stringify({ email: data.email, senha: data.senha })
          })

        // Se a API retornou 200 (login com sucesso)
        if (response.status == 200) {
            // Obtém os dados do cliente e o token JWT
            const dados = await response.json()
            // Guarda os dados no estado global Zustand
            logaCliente(dados)

            // Se o usuário marcou "Manter-me conectado"
            if (data.manter) {
                // Salva no navegador para próximas visitas
                localStorage.setItem("clienteKey", JSON.stringify(dados))
            } else {
                // Se não marcou, remove dados salvos anteriormente
                if (localStorage.getItem("clienteKey")) {
                    localStorage.removeItem("clienteKey")
                }
            }

            // Redireciona para a página inicial (cardápio)
            navigate("/")
        } else {
            // Se email/senha estão errados, mostra mensagem de erro
            toast.error("Login ou senha incorretos.")
        }
    
    }

    // ===== RENDER =====
    return (
        <section className="bg-gray-50 dark:bg-black">
            {/* Espaço de preenchimento */}
            <p style={{height: 48}}></p>
            
            <div className="flex flex-col items-center px-6 py-8 mx-auto md:h-screen lg:py-0">
                {/* Container do formulário */}
                <div className="w-full bg-white rounded-lg shadow dark:border md:mt-0 sm:max-w-md xl:p-0 dark:bg-gray-800 dark:border-gray-700">
                    <div className="p-6 space-y-4 md:space-y-6 sm:p-8">
                        {/* Título */}
                        <h1 className="text-xl font-bold leading-tight tracking-tight text-gray-900 md:text-2xl dark:text-white">
                            Dados de acesso do cliente
                        </h1>
                        
                        {/* Formulário de Login */}
                        <form className="space-y-4 md:space-y-6"
                              onSubmit={handleSubmit(verificaLogin)}>
                            
                            {/* Campo Email */}
                            <div>
                                <label htmlFor="email" className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Seu email</label>
                                <input type="email" id="email"
                                       className="bg-gray-50 border border-gray-300 text-gray-900 rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border_blue-500
                                        "required 
                                         {...register("email")} />
                            </div>
                            
                            {/* Campo Senha */}
                            <div>
                                <label htmlFor="senha" className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Senha de acesso</label>
                                <input type="password" id="senha"
                                       className="bg-gray-50 border border-gray-300 text-gray-900 rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500
                                        "required 
                                         {...register("senha")} />
                            </div>
                            
                            {/* Checkbox Manter Conectado */}
                            <div>
                                <div>
                                    <div>
                                        <input id="remember" type="checkbox" aria-describedby="remember"
                                               className="w-4 h-4 border border-gray-300 rounded bg-gray-50 focus:ring-3 focus:ring-primary-300 dark:bg-gray-700 dark:border-gray-600 dark:focus:ring-primary-600 dark:ring-offset-gray-800"
                                               {...register("manter")} />
                                    </div>
                                    <div>
                                        <label htmlFor="remember" className="text-gray-500 dark:text-gray-300">Manter concectado</label>
                                    </div>
                                </div>
                                <a href="#" className="text-sm font-medium text-primary-600 hover:underline dark:text-primary-500">Esqueceu a senha?</a>
                            </div>
                            
                            {/* Botão Enviar */}
                            <button type="submit" className="w-full text-white bg-gray-600 hover:bg-blue-600 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus-ring-blue-800">
                                Entrar
                            </button>
                            
                            {/* Link para cadastro */}
                            <p className="text-sm font-light text-gray-500 dark:text-gray-400">
                                Ainda não tem uma conta? <Link to="/cadastro" className="font-medium text-primary-600 hover:underline dark:text-primary-500">Cadastre-se</Link>
                            </p>
                        </form>
                    </div>
                </div>
            </div>

        </section>
    )
}