export default function Card({
  children,
  className = '',
  hover = true,
  glass = true,
  onClick,
}) {
  return (
    <div
      onClick={onClick}
      className={`rounded-2xl p-5 transition-transform duration-200 ease-out ${
        hover ? 'hover:-translate-y-1' : ''
      } ${
        glass
          ? 'glass-card shadow-luxury dark:shadow-luxury-dark'
          : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800'
      } ${onClick ? 'cursor-pointer' : ''} ${className}`}
    >
      {children}
    </div>
  );
}
