export const PEDIDO_STATUS = [
  'PEDIDO REALIZADO',
  'PAGAMENTO CONFIRMADO',
  'PEDIDO ENVIADO',
  'PEDIDO ENTREGUE',
] as const

export type PedidoStatus = (typeof PEDIDO_STATUS)[number]

export interface Pedido {
  id: number
  created_at: string
  produto: string
  status: PedidoStatus
  data: string
  'id produto': string
  valor: string
}

export type PedidoInsert = Omit<Pedido, 'id' | 'created_at'>

export type PedidoUpdate = Partial<PedidoInsert>
