interface BotanicalGridProps {
  cols?: number
  rows?: number
  cellPx?: number
  className?: string
}

/**
 * Plain-DOM radial-fading editorial rule grid.
 * Drawn with real DOM lines (no ::before/::after or CSS masks) so Liquid Glass
 * lenses capture and bend the lines faithfully in WebGL2.
 */
export function BotanicalGrid({
  cols = 17,
  rows = 11,
  cellPx = 44,
  className = '',
}: BotanicalGridProps) {
  const fade = (col: number, row: number) => {
    const distance = Math.hypot(
      (col - (cols - 1) / 2) / (cols / 2),
      (row - (rows - 1) / 2) / (rows / 2),
    )
    return Math.min(1, Math.max(0, (1 - distance) / 0.52))
  }

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none grid select-none ${className}`}
      style={{ gridTemplateColumns: `repeat(${cols}, ${cellPx}px)` }}
    >
      {Array.from({ length: cols * rows }, (_, i) => {
        const col = i % cols
        const row = Math.floor(i / cols)
        const opacity = fade(col, row)
        return (
          <span
            key={i}
            className="relative block"
            style={{ width: cellPx, height: cellPx, opacity }}
          >
            <span className="absolute inset-x-0 top-0 h-px bg-herb-700/12 dark:bg-herb-200/12" />
            <span className="absolute inset-y-0 left-0 w-px bg-herb-700/12 dark:bg-herb-200/12" />
          </span>
        )
      })}
    </div>
  )
}
