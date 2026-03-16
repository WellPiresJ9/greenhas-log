import { useState } from 'react'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import type { Pedido } from '@/types/pedido'

interface OrderDeleteDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  pedido: Pedido | null
  onConfirm: (id: number) => Promise<void>
}

export function OrderDeleteDialog({
  open,
  onOpenChange,
  pedido,
  onConfirm,
}: OrderDeleteDialogProps) {
  const [deleting, setDeleting] = useState(false)

  const handleDelete = async () => {
    if (!pedido) return
    setDeleting(true)
    try {
      await onConfirm(pedido.id)
      onOpenChange(false)
    } finally {
      setDeleting(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[400px]">
        <DialogHeader>
          <DialogTitle>Excluir Pedido</DialogTitle>
          <DialogDescription>
            Tem certeza que deseja excluir o pedido{' '}
            <strong>{pedido?.['id produto']}</strong>? Esta ação não pode ser
            desfeita.
          </DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <Button
            variant="outline"
            onClick={() => onOpenChange(false)}
          >
            Cancelar
          </Button>
          <Button
            variant="destructive"
            onClick={handleDelete}
            disabled={deleting}
          >
            {deleting ? 'Excluindo...' : 'Excluir'}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
