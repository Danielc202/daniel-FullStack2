import Titulo from './components/Titulo'
import { Outlet } from 'react-router-dom'
import { Toaster } from 'sonner'

// Layout geral - envolve todas as páginas
export default function Layout() {
    return(
        <>
          {/* Cabeçalho com logo e menu de navegação */}
          <Titulo />
          
          {/* Renderiza a página específica da rota */}
          <Outlet />
          
          {/* Sistema de notificações (toast) */}
          <Toaster richColors position="top-center" />
        </>
    )
}