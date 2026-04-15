// Tipo que descreve os dados de um cliente
import type { ClienteType } from "../util/ClienteType"
// Biblioteca Zustand para estado global
import { create } from "zustand"

// Tipo para o store Zustand do cliente
type ClienteStore = {
    cliente: ClienteType  // Dados do cliente logado
    logaCliente: (clienteLogado: ClienteType) => void  // Faz login
    deslogaCliente: () => void  // Faz logout
}

// Cria e exporta o store Zustand
export const useClienteStore = create<ClienteStore>
((set) => ({
    // Começa vazio - sem cliente logado
    cliente: {} as ClienteType,
    // Função para fazer login - armazena dados do cliente
    logaCliente: (clienteLogado) => set({cliente: clienteLogado}),
    // Função para fazer logout - limpa os dados do cliente
    deslogaCliente: () => set({cliente: {} as ClienteType})
}))