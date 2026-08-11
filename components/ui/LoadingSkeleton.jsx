export default function LoadingSkeleton({ rows = 4 }) {
  return (
    <div className="w-full space-y-4 animate-pulse">
      {Array.from({ length: rows }).map((_, idx) => (
        <div
          key={idx}
          className="h-20 bg-slate-200 dark:bg-slate-800/60 rounded-2xl w-full"
        />
      ))}
    </div>
  );
}
