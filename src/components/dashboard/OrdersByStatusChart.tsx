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

interface DataItem {
  label: string
  count: number
}

interface OrdersByStatusChartProps {
  data: DataItem[]
}

export function OrdersByStatusChart({ data }: OrdersByStatusChartProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Pedidos por Status</CardTitle>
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
            <YAxis allowDecimals={false} tick={{ fontSize: 12 }} />
            <Tooltip
              contentStyle={{
                borderRadius: '8px',
                border: '1px solid var(--border)',
                background: 'var(--background)',
              }}
            />
            <Bar
              dataKey="count"
              fill="oklch(0.623 0.214 259.815)"
              radius={[4, 4, 0, 0]}
              name="Pedidos"
            />
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  )
}
