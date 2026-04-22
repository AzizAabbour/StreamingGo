const Skeleton = ({ className }) => {
  return (
    <div className={`animate-pulse bg-slate-200 rounded-xl ${className}`}></div>
  );
};

export const StreamCardSkeleton = () => {
  return (
    <div className="space-y-4">
      <Skeleton className="aspect-video rounded-2xl" />
      <div className="flex gap-3">
        <Skeleton className="w-12 h-12 rounded-2xl shrink-0" />
        <div className="flex-1 space-y-2">
          <Skeleton className="h-4 w-3/4" />
          <Skeleton className="h-3 w-1/2" />
        </div>
      </div>
    </div>
  );
};

export default Skeleton;
