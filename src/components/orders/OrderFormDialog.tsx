import { useEffect, useState } from 'react'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import type { Pedido, PedidoInsert, PedidoStatus } from '@/types/pedido'
import { PEDIDO_STATUS } from '@/types/pedido'
import { STATUS_CONFIG } from '@/lib/constants'
import { toISODate, toDateString } from '@/lib/formatters'

interface OrderFormDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  pedido?: Pedido | null
  onSave: (data: PedidoInsert) => Promise<void>
}

interface FormState {
  produto: string
  'id produto': string
  data: string // ISO format for <input type="date">
  valor: string
  status: PedidoStatus
}

const emptyForm: FormState = {
  produto: '',
  'id produto': '',
  data: '',
  valor: '',
  status: 'PEDIDO REALIZADO',
}

export function OrderFormDialog({
  open,
  onOpenChange,
  pedido,
  onSave,
}: OrderFormDialogProps) {
  const [form, setForm] = useState<FormState>(emptyForm)
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    if (pedido) {
      setForm({
        produto: pedido.produto,
        'id produto': pedido['id produto'],
        data: toISODate(pedido.data),
        valor: pedido.valor,
        status: pedido.status,
      })
    } else {
      setForm(emptyForm)
    }
  }, [pedido, open])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSaving(true)
    try {
      const insert: PedidoInsert = {
        produto: form.produto,
        'id produto': form['id produto'],
        data: toDateString(form.data),
        valor: form.valor,
        status: form.status,
      }
      await onSave(insert)
      onOpenChange(false)
    } finally {
      setSaving(false)
    }
  }

  const isEditing = !!pedido

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px] max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>
            {isEditing ? 'Editar Pedido' : 'Novo Pedido'}
          </DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="id_produto">ID Produto</Label>
              <Input
                id="id_produto"
                value={form['id produto']}
                onChange={(e) =>
                  setForm({ ...form, 'id produto': e.target.value })
                }
                placeholder="#0000000"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="status">Status</Label>
              <Select
                value={form.status}
                onValueChange={(v) =>
                  setForm({ ...form, status: v as PedidoStatus })
                }
              >
                <SelectTrigger id="status">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {PEDIDO_STATUS.map((s) => (
                    <SelectItem key={s} value={s}>
                      {STATUS_CONFIG[s].label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="produto">Produto</Label>
            <Input
              id="produto"
              value={form.produto}
              onChange={(e) => setForm({ ...form, produto: e.target.value })}
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="valor">Valor</Label>
              <Input
                id="valor"
                value={form.valor}
                onChange={(e) => setForm({ ...form, valor: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="data">Data</Label>
              <Input
                id="data"
                type="date"
                value={form.data}
                onChange={(e) => setForm({ ...form, data: e.target.value })}
              />
            </div>
          </div>

          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
            >
              Cancelar
            </Button>
            <Button type="submit" disabled={saving}>
              {saving ? 'Salvando...' : isEditing ? 'Salvar' : 'Criar Pedido'}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
