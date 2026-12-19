interface GeometricDividerProps {
  variant?: 'dark' | 'light';
  className?: string;
}

export function GeometricDivider({
  variant = 'dark',
  className = '',
}: GeometricDividerProps) {
  return (
    <div
      aria-hidden="true"
      className={`w-full ${
        variant === 'dark' ? 'lattice-band-dark' : 'lattice-band-light'
      } ${className}`}
    />
  );
}
