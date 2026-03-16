import { useCallback, useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'
import type { Pedido, PedidoInsert, PedidoStatus, PedidoUpdate } from '@/types/pedido'
import { toast } from 'sonner'

export function useOrders() {
  const [orders, setOrders] = useState<Pedido[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetchOrders = useCallback(async () => {
    try {
      setLoading(true)
      setError(null)
      const { data, error: err } = await supabase
        .from('logistica_demoyt')
        .select('*')
        .order('created_at', { ascending: false })

      if (err) throw err
      setOrders(data as Pedido[])
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Erro ao buscar pedidos'
      setError(message)
      toast.error(message)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchOrders()
  }, [fetchOrders])

  const createOrder = async (order: PedidoInsert) => {
    try {
      const { data, error: err } = await supabase
        .from('logistica_demoyt')
        .insert(order)
        .select()
        .single()

      if (err) throw err
      setOrders((prev) => [data as Pedido, ...prev])
      toast.success('Pedido criado com sucesso!')
      return data as Pedido
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Erro ao criar pedido'
      toast.error(message)
      throw err
    }
  }

  const updateOrder = async (id: number, updates: PedidoUpdate) => {
    try {
      const { data, error: err } = await supabase
        .from('logistica_demoyt')
        .update(updates)
        .eq('id', id)
        .select()
        .single()

      if (err) throw err
      setOrders((prev) =>
        prev.map((o) => (o.id === id ? (data as Pedido) : o))
      )
      toast.success('Pedido atualizado com sucesso!')
      return data as Pedido
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Erro ao atualizar pedido'
      toast.error(message)
      throw err
    }
  }

  const updateStatus = async (id: number, status: PedidoStatus) => {
    try {
      const { data, error: err } = await supabase
        .from('logistica_demoyt')
        .update({ status })
        .eq('id', id)
        .select()
        .single()

      if (err) throw err
      setOrders((prev) =>
        prev.map((o) => (o.id === id ? (data as Pedido) : o))
      )
      return data as Pedido
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Erro ao atualizar status'
      toast.error(message)
      throw err
    }
  }

  const deleteOrder = async (id: number) => {
    try {
      const { error: err } = await supabase
        .from('logistica_demoyt')
        .delete()
        .eq('id', id)

      if (err) throw err
      setOrders((prev) => prev.filter((o) => o.id !== id))
      toast.success('Pedido excluído com sucesso!')
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Erro ao excluir pedido'
      toast.error(message)
      throw err
    }
  }

  return {
    orders,
    loading,
    error,
    fetchOrders,
    createOrder,
    updateOrder,
    updateStatus,
    deleteOrder,
  }
}
