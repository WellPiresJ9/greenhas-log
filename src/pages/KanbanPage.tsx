import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Plus, Loader2 } from 'lucide-react'
import { KanbanBoard } from '@/components/kanban/KanbanBoard'
import { OrderFormDialog } from '@/components/orders/OrderFormDialog'
import { OrderDeleteDialog } from '@/components/orders/OrderDeleteDialog'
import { useOrders } from '@/hooks/useOrders'
import type { Pedido, PedidoInsert } from '@/types/pedido'

export function KanbanPage() {
  const { orders, loading, createOrder, updateOrder, updateStatus, deleteOrder } =
    useOrders()

  const [formOpen, setFormOpen] = useState(false)
  const [editingPedido, setEditingPedido] = useState<Pedido | null>(null)
  const [deletingPedido, setDeletingPedido] = useState<Pedido | null>(null)
  const [deleteOpen, setDeleteOpen] = useState(false)

  const handleNewOrder = () => {
    setEditingPedido(null)
    setFormOpen(true)
  }

  const handleEdit = (pedido: Pedido) => {
    setEditingPedido(pedido)
    setFormOpen(true)
  }

  const handleDelete = (pedido: Pedido) => {
    setDeletingPedido(pedido)
    setDeleteOpen(true)
  }

  const handleSave = async (data: PedidoInsert) => {
    if (editingPedido) {
      await updateOrder(editingPedido.id, data)
    } else {
      await createOrder(data)
    }
  }

  const handleConfirmDelete = async (id: number) => {
    await deleteOrder(id)
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-[60vh]">
        <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
      </div>
    )
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Pedidos</h1>
        <Button onClick={handleNewOrder}>
          <Plus className="h-4 w-4 mr-2" />
          Novo Pedido
        </Button>
      </div>

      <KanbanBoard
        orders={orders}
        onUpdateStatus={updateStatus}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />

      <OrderFormDialog
        open={formOpen}
        onOpenChange={setFormOpen}
        pedido={editingPedido}
        onSave={handleSave}
      />

      <OrderDeleteDialog
        open={deleteOpen}
        onOpenChange={setDeleteOpen}
        pedido={deletingPedido}
        onConfirm={handleConfirmDelete}
      />
    </div>
  )
}
