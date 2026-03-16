import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Package, DollarSign, Ship, CheckCircle2 } from 'lucide-react'
import { formatCurrency } from '@/lib/formatters'

interface KpiCardsProps {
  totalOrders: number
  totalValue: number
  inTransit: number
  delivered: number
}

export function KpiCards({
  totalOrders,
  totalValue,
  inTransit,
  delivered,
}: KpiCardsProps) {
  const kpis = [
    {
      title: 'Total de Pedidos',
      value: totalOrders.toString(),
      icon: Package,
      color: 'text-blue-600',
    },
    {
      title: 'Valor Total',
      value: formatCurrency(totalValue),
      icon: DollarSign,
      color: 'text-green-600',
    },
    {
      title: 'Em Trânsito',
      value: inTransit.toString(),
      icon: Ship,
      color: 'text-purple-600',
    },
    {
      title: 'Entregues',
      value: delivered.toString(),
      icon: CheckCircle2,
      color: 'text-emerald-600',
    },
  ]

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {kpis.map((kpi) => (
        <Card key={kpi.title}>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              {kpi.title}
            </CardTitle>
            <kpi.icon className={`h-4 w-4 ${kpi.color}`} />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{kpi.value}</div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
