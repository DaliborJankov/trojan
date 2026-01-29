import { Card, Skeleton } from '@/components'

export const TokenInfoSkeleton = () => {
  return (
    <Card
      variant="bordered"
      header={
        <div className="flex items-center gap-3">
          <Skeleton variant="circular" width={40} height={40} />
          <div className="flex flex-col gap-1">
            <Skeleton width={80} height={12} />
            <Skeleton width={120} height={10} />
          </div>
          <Skeleton className="ml-auto" width={90} height={20} />
        </div>
      }
    >
      <div className="grid grid-cols-2 gap-4 text-sm sm:grid-cols-4">
        {Array.from({ length: 4 }).map((_, index) => (
          <div key={index} className="space-y-2">
            <Skeleton width={70} height={10} />
            <Skeleton width={90} height={14} />
          </div>
        ))}
      </div>
    </Card>
  )
}
