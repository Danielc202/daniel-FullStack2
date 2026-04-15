// Tipo que descreve um cliente autenticado
export type ClienteType = {
    id: string       // ID único do cliente
    nome: string     // Nome completo
    email: string    // Email de login
    token?: string   // Token JWT para autenticação (opcional)
    role: string     // Tipo de usuário (ex: USER, ADMIN)
}