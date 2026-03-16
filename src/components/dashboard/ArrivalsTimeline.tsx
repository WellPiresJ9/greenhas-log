import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { CalendarClock } from 'lucide-react'
import type { Pedido } from '@/types/pedido'
import { formatDate } from '@/lib/formatters'
import { STATUS_CONFIG } from '@/lib/constants'

interface ArrivalsTimelineProps {
  arrivals: Pedido[]
}

export function ArrivalsTimeline({ arrivals }: ArrivalsTimelineProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base flex items-center gap-2">
          <CalendarClock className="h-4 w-4" />
          Próximas Chegadas
        </CardTitle>
      </CardHeader>
      <CardContent>
        {arrivals.length === 0 ? (
          <p className="text-sm text-muted-foreground text-center py-4">
            Nenhuma chegada prevista
          </p>
        ) : (
          <div className="space-y-3">
            {arrivals.map((pedido) => {
              const config = STATUS_CONFIG[pedido.status]
              return (
                <div
                  key={pedido.id}
                  className="flex items-start gap-3 p-2 rounded-md hover:bg-muted/50 transition-colors"
                >
                  <div className="text-sm font-medium text-muted-foreground min-w-[80px]">
                    {formatDate(pedido.data)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium truncate">
                        {pedido.produto}
                      </span>
                      <Badge
                        variant="outline"
                        className={`text-xs shrink-0 ${config.color}`}
                      >
                        {config.label}
                      </Badge>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </CardContent>
    </Card>
  )
}
