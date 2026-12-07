export function Card({ as: Component = 'div', className = '', ...props }) {
  return (
    <Component
      className={`rounded-card border border-line bg-surface p-5 shadow-sm ${className}`}
      {...props}
    />
  );
}
