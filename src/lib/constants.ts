import type { PedidoStatus } from '@/types/pedido'

export interface StatusConfig {
  label: string
  color: string
  bgColor: string
  borderColor: string
}

export const STATUS_CONFIG: Record<PedidoStatus, StatusConfig> = {
  'PEDIDO REALIZADO': {
    label: 'Pedido Realizado',
    color: 'text-blue-700',
    bgColor: 'bg-blue-50',
    borderColor: 'border-blue-200',
  },
  'PAGAMENTO CONFIRMADO': {
    label: 'Pagamento Confirmado',
    color: 'text-amber-700',
    bgColor: 'bg-amber-50',
    borderColor: 'border-amber-200',
  },
  'PEDIDO ENVIADO': {
    label: 'Pedido Enviado',
    color: 'text-purple-700',
    bgColor: 'bg-purple-50',
    borderColor: 'border-purple-200',
  },
  'PEDIDO ENTREGUE': {
    label: 'Pedido Entregue',
    color: 'text-green-700',
    bgColor: 'bg-green-50',
    borderColor: 'border-green-200',
  },
}

export const KANBAN_COLUMNS: PedidoStatus[] = [
  'PEDIDO REALIZADO',
  'PAGAMENTO CONFIRMADO',
  'PEDIDO ENVIADO',
  'PEDIDO ENTREGUE',
]
