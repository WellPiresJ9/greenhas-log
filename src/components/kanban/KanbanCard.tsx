import { useSortable } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Pencil, Trash2 } from 'lucide-react'
import type { Pedido } from '@/types/pedido'
import { parseValor, formatCurrency, formatDate } from '@/lib/formatters'

interface KanbanCardProps {
  pedido: Pedido
  onEdit: (pedido: Pedido) => void
  onDelete: (pedido: Pedido) => void
}

export function KanbanCard({ pedido, onEdit, onDelete }: KanbanCardProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: pedido.id, data: { pedido } })

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  }

  const valor = parseValor(pedido.valor)

  return (
    <Card
      ref={setNodeRef}
      style={style}
      className="cursor-grab active:cursor-grabbing shadow-sm hover:shadow-md transition-shadow"
      {...attributes}
      {...listeners}
    >
      <CardHeader className="p-3 pb-0">
        <div className="flex items-center justify-between">
          <Badge variant="outline" className="text-xs font-mono">
            {pedido['id produto']}
          </Badge>
          <div className="flex gap-1">
            <Button
              variant="ghost"
              size="icon"
              className="h-6 w-6"
              onClick={(e) => {
                e.stopPropagation()
                onEdit(pedido)
              }}
            >
              <Pencil className="h-3 w-3" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="h-6 w-6 text-destructive hover:text-destructive"
              onClick={(e) => {
                e.stopPropagation()
                onDelete(pedido)
              }}
            >
              <Trash2 className="h-3 w-3" />
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent className="p-3 pt-2 space-y-1.5">
        <p className="font-medium text-sm leading-tight">{pedido.produto}</p>
        {valor > 0 && (
          <div className="text-xs font-medium">
            {formatCurrency(valor)}
          </div>
        )}
        {pedido.data && (
          <div className="text-xs text-muted-foreground">
            Data: {formatDate(pedido.data)}
          </div>
        )}
      </CardContent>
    </Card>
  )
}
