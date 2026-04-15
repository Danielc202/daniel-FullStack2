// Tipo que descreve um restaurante
import type { RestauranteType } from "./RestauranteType"

// Tipo que descreve um produto no cardápio
export type ProdutoType = {
    id: number                  // ID único do produto
    descricao: string           // Nome/descrição do produto
    preco: number               // Preço em centavos ou reais
    foto: string                // URL da imagem do produto
    ingredientes: string        // Lista de ingredientes (texto)
    Tipo: string                // Categoria (entrada, prato, sobremesa, etc)
    tempoPreparo: number | null // Minutos para preparar
    createdAt: Date             // Data de criação
    updatedAt: Date             // Última atualização
    status: boolean             // Se está disponível ou não
    restauranteId: number       // ID do restaurante que oferece
    restaurante: RestauranteType // Dados completos do restaurante
}