import { Loader2 } from 'lucide-react'
import { useOrders } from '@/hooks/useOrders'
import { useDashboardData } from '@/hooks/useDashboardData'
import { KpiCards } from '@/components/dashboard/KpiCards'
import { OrdersByStatusChart } from '@/components/dashboard/OrdersByStatusChart'
import { OrdersValueChart } from '@/components/dashboard/OrdersValueChart'
import { ArrivalsTimeline } from '@/components/dashboard/ArrivalsTimeline'

export function DashboardPage() {
  const { orders, loading } = useOrders()
  const {
    totalOrders,
    totalValue,
    inTransit,
    delivered,
    ordersByStatus,
    valueByStatus,
    upcomingArrivals,
  } = useDashboardData(orders)

  if (loading) {
    return (
      <div className="flex items-center justify-center h-[60vh]">
        <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Dashboard</h1>

      <KpiCards
        totalOrders={totalOrders}
        totalValue={totalValue}
        inTransit={inTransit}
        delivered={delivered}
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <OrdersByStatusChart data={ordersByStatus} />
        <OrdersValueChart data={valueByStatus} />
      </div>

      <ArrivalsTimeline arrivals={upcomingArrivals} />
    </div>
  )
}
