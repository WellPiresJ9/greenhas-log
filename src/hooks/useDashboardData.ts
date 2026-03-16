import { useMemo } from 'react'
import type { Pedido, PedidoStatus } from '@/types/pedido'
import { STATUS_CONFIG, KANBAN_COLUMNS } from '@/lib/constants'
import { parseValor, parseDateDDMMYYYY } from '@/lib/formatters'

export function useDashboardData(orders: Pedido[]) {
  const totalOrders = orders.length

  const totalValue = useMemo(
    () => orders.reduce((sum, o) => sum + parseValor(o.valor), 0),
    [orders]
  )

  const inTransit = useMemo(
    () => orders.filter((o) => o.status === 'PEDIDO ENVIADO').length,
    [orders]
  )

  const delivered = useMemo(
    () => orders.filter((o) => o.status === 'PEDIDO ENTREGUE').length,
    [orders]
  )

  const ordersByStatus = useMemo(() => {
    const counts: Record<PedidoStatus, number> = {
      'PEDIDO REALIZADO': 0,
      'PAGAMENTO CONFIRMADO': 0,
      'PEDIDO ENVIADO': 0,
      'PEDIDO ENTREGUE': 0,
    }
    for (const order of orders) {
      counts[order.status]++
    }
    return KANBAN_COLUMNS.map((status) => ({
      status,
      label: STATUS_CONFIG[status].label,
      count: counts[status],
    }))
  }, [orders])

  const valueByStatus = useMemo(() => {
    const values: Record<PedidoStatus, number> = {
      'PEDIDO REALIZADO': 0,
      'PAGAMENTO CONFIRMADO': 0,
      'PEDIDO ENVIADO': 0,
      'PEDIDO ENTREGUE': 0,
    }
    for (const order of orders) {
      values[order.status] += parseValor(order.valor)
    }
    return KANBAN_COLUMNS.map((status) => ({
      status,
      label: STATUS_CONFIG[status].label,
      value: values[status],
    }))
  }, [orders])

  const upcomingArrivals = useMemo(() => {
    const today = new Date()
    today.setHours(0, 0, 0, 0)
    return orders
      .filter((o) => {
        const d = parseDateDDMMYYYY(o.data)
        return d && d >= today && o.status !== 'PEDIDO ENTREGUE'
      })
      .sort((a, b) => {
        const da = parseDateDDMMYYYY(a.data)!
        const db = parseDateDDMMYYYY(b.data)!
        return da.getTime() - db.getTime()
      })
      .slice(0, 10)
  }, [orders])

  return {
    totalOrders,
    totalValue,
    inTransit,
    delivered,
    ordersByStatus,
    valueByStatus,
    upcomingArrivals,
  }
}
