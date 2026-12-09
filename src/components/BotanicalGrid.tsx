interface BotanicalGridProps {
  cellPx?: number
  fadeBottom?: boolean
  className?: string
}

/**
 * Full-bleed edge-to-edge architectural grid rendered with tiled CSS linear gradients
 * (no CSS masks or pseudo-elements) so Liquid Glass lenses refract it cleanly at any viewport width.
 */
export function BotanicalGrid({
  cellPx = 44,
  fadeBottom = false,
  className = '',
}: BotanicalGridProps) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
      style={{
        backgroundImage:
          'linear-gradient(to right, var(--hr-grid-line) 1px, transparent 1px), linear-gradient(to bottom, var(--hr-grid-line) 1px, transparent 1px)',
        backgroundSize: `${cellPx}px ${cellPx}px`,
        backgroundPosition: 'top center',
      }}
    >
      {fadeBottom && (
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(to bottom, transparent 0%, transparent 45%, var(--hr-canvas) 100%)',
          }}
        />
      )}
    </div>
  )
}
