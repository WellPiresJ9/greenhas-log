import { useDroppable } from '@dnd-kit/core'
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable'
import { Badge } from '@/components/ui/badge'
import { KanbanCard } from './KanbanCard'
import type { Pedido, PedidoStatus } from '@/types/pedido'
import { STATUS_CONFIG } from '@/lib/constants'
import { cn } from '@/lib/utils'

interface KanbanColumnProps {
  status: PedidoStatus
  pedidos: Pedido[]
  onEdit: (pedido: Pedido) => void
  onDelete: (pedido: Pedido) => void
}

export function KanbanColumn({ status, pedidos, onEdit, onDelete }: KanbanColumnProps) {
  const { setNodeRef, isOver } = useDroppable({ id: status })
  const config = STATUS_CONFIG[status]

  return (
    <div
      className={cn(
        'flex flex-col rounded-lg border min-w-[280px] w-[280px] shrink-0 md:w-auto md:flex-1',
        config.bgColor,
        config.borderColor,
        isOver && 'ring-2 ring-primary/30'
      )}
    >
      <div className="flex items-center justify-between p-3 border-b border-inherit">
        <h3 className={cn('text-sm font-semibold', config.color)}>
          {config.label}
        </h3>
        <Badge variant="secondary" className="text-xs">
          {pedidos.length}
        </Badge>
      </div>
      <div
        ref={setNodeRef}
        className="flex-1 p-2 space-y-2 overflow-y-auto min-h-[200px]"
      >
        <SortableContext
          items={pedidos.map((p) => p.id)}
          strategy={verticalListSortingStrategy}
        >
          {pedidos.map((pedido) => (
            <KanbanCard
              key={pedido.id}
              pedido={pedido}
              onEdit={onEdit}
              onDelete={onDelete}
            />
          ))}
        </SortableContext>
        {pedidos.length === 0 && (
          <p className="text-xs text-muted-foreground text-center py-8">
            Nenhum pedido
          </p>
        )}
      </div>
    </div>
  )
}
