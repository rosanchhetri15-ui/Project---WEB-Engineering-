const variants = {
  primary: 'bg-primary text-primary-contrast hover:opacity-90',
  ghost: 'border border-line text-fg hover:bg-surface',
  danger: 'bg-red-600 text-white hover:opacity-90 dark:bg-red-500',
};

const sizes = {
  md: 'px-4 py-2 text-sm',
  sm: 'px-3 py-1.5 text-sm',
};

export function Button({ variant = 'primary', size = 'md', className = '', type = 'button', ...props }) {
  return (
    <button
      type={type}
      className={`inline-flex items-center justify-center gap-2 rounded-card font-medium transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:cursor-not-allowed disabled:opacity-50 ${variants[variant] ?? variants.primary} ${sizes[size] ?? sizes.md} ${className}`}
      {...props}
    />
  );
}
