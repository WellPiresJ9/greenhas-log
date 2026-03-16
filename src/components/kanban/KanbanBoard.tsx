import { DndContext, DragOverlay, closestCorners, PointerSensor, useSensor, useSensors } from '@dnd-kit/core'
import type { DragEndEvent, DragStartEvent } from '@dnd-kit/core'
import { useMemo, useState } from 'react'
import { KanbanColumn } from './KanbanColumn'
import { KanbanCard } from './KanbanCard'
import type { Pedido, PedidoStatus } from '@/types/pedido'
import { KANBAN_COLUMNS } from '@/lib/constants'

interface KanbanBoardProps {
  orders: Pedido[]
  onUpdateStatus: (id: number, status: PedidoStatus) => Promise<Pedido>
  onEdit: (pedido: Pedido) => void
  onDelete: (pedido: Pedido) => void
}

export function KanbanBoard({ orders, onUpdateStatus, onEdit, onDelete }: KanbanBoardProps) {
  const [activeId, setActiveId] = useState<number | null>(null)

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: { distance: 8 },
    })
  )

  const grouped = useMemo(() => {
    const map: Record<PedidoStatus, Pedido[]> = {
      'PEDIDO REALIZADO': [],
      'PAGAMENTO CONFIRMADO': [],
      'PEDIDO ENVIADO': [],
      'PEDIDO ENTREGUE': [],
    }
    for (const order of orders) {
      if (map[order.status]) {
        map[order.status].push(order)
      }
    }
    return map
  }, [orders])

  const activePedido = activeId
    ? orders.find((o) => o.id === activeId) ?? null
    : null

  function handleDragStart(event: DragStartEvent) {
    setActiveId(event.active.id as number)
  }

  async function handleDragEnd(event: DragEndEvent) {
    setActiveId(null)
    const { active, over } = event
    if (!over) return

    const pedidoId = active.id as number
    let targetStatus: PedidoStatus | null = null

    if (KANBAN_COLUMNS.includes(over.id as PedidoStatus)) {
      targetStatus = over.id as PedidoStatus
    } else {
      const overPedido = orders.find((o) => o.id === over.id)
      if (overPedido) targetStatus = overPedido.status
    }

    if (!targetStatus) return

    const currentPedido = orders.find((o) => o.id === pedidoId)
    if (!currentPedido || currentPedido.status === targetStatus) return

    await onUpdateStatus(pedidoId, targetStatus)
  }

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCorners}
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
    >
      <div className="flex gap-4 overflow-x-auto pb-4">
        {KANBAN_COLUMNS.map((status) => (
          <KanbanColumn
            key={status}
            status={status}
            pedidos={grouped[status]}
            onEdit={onEdit}
            onDelete={onDelete}
          />
        ))}
      </div>
      <DragOverlay>
        {activePedido && (
          <KanbanCard
            pedido={activePedido}
            onEdit={() => {}}
            onDelete={() => {}}
          />
        )}
      </DragOverlay>
    </DndContext>
  )
}
