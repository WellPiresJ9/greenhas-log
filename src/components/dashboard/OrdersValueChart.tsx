import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { formatCurrency } from '@/lib/formatters'

interface DataItem {
  label: string
  value: number
}

interface OrdersValueChartProps {
  data: DataItem[]
}

export function OrdersValueChart({ data }: OrdersValueChartProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Valor por Status</CardTitle>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
            <XAxis
              dataKey="label"
              tick={{ fontSize: 12 }}
              interval={0}
              angle={-15}
              textAnchor="end"
              height={60}
            />
            <YAxis tick={{ fontSize: 12 }} tickFormatter={(v) => `R$${(v / 1000).toFixed(0)}k`} />
            <Tooltip
              formatter={(value) => [formatCurrency(Number(value)), 'Valor']}
              contentStyle={{
                borderRadius: '8px',
                border: '1px solid var(--border)',
                background: 'var(--background)',
              }}
            />
            <Bar
              dataKey="value"
              fill="oklch(0.546 0.245 262.881)"
              radius={[4, 4, 0, 0]}
              name="Valor"
            />
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  )
}
