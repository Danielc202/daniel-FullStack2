import { StrictMode, useEffect } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'

// Páginas da aplicação
import App from './App.tsx'
import Login from './Login.tsx'
import Registro from './Registro.tsx'
import Detalhes from './Detalhes.tsx'
import Perfil from './Perfil.tsx'
import AdminProdutos from './AdminProdutos.tsx'

// Layout geral e roteamento
import Layout from './Layout.tsx'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import { useClienteStore } from './context/ClienteContext'

// Verifica se o usuário já está logado e restaura a sessão
function AppWithPersistence() {
  const { logaCliente } = useClienteStore()

  // Ao carregar a app, tenta recuperar dados do cliente do localStorage
  useEffect(() => {
    const clienteSalvo = localStorage.getItem("clienteKey")
    if (clienteSalvo) {
      try {
        // Se encontrou dados, faz login automático
        const cliente = JSON.parse(clienteSalvo)
        logaCliente(cliente)
      } catch (error) {
        // Se a dados corrompidos, remove e avisa no console
        console.error("Erro ao carregar cliente do localStorage:", error)
        localStorage.removeItem("clienteKey")
      }
    }
  }, [logaCliente])

  // Define todas as rotas da aplicação
  const rotas = createBrowserRouter([
    {
      path: '/',
      element: <Layout/>,
      children: [
        { index: true, element: <App />},
        { path: 'login', element: <Login /> },
        { path: 'cadastro', element: <Registro/>},
        { path: 'detalhes/:produtoId', element: <Detalhes /> },
        { path: 'admin', element: <AdminProdutos /> },
        { path: 'perfil', element: <Perfil /> },
      ],
    },
  ])

  return <RouterProvider router={rotas} />
}

// Monta a aplicação no elemento #root do HTML
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <AppWithPersistence />
  </StrictMode>,
)
