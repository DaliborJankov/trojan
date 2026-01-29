import { Card, Skeleton } from '@/components'

export const TradesTableSkeleton = () => {
  return (
    <Card
      variant="bordered"
      header={<Skeleton width={120} height={14} />}
    >
      <div className="space-y-3">
        <div className="grid grid-cols-5 gap-3">
          {Array.from({ length: 5 }).map((_, index) => (
            <Skeleton key={index} height={12} />
          ))}
        </div>
        {Array.from({ length: 6 }).map((_, row) => (
          <div key={row} className="grid grid-cols-5 gap-3">
            {Array.from({ length: 5 }).map((_, col) => (
              <Skeleton key={col} height={12} />
            ))}
          </div>
        ))}
      </div>
    </Card>
  )
}
