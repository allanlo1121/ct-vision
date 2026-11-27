


interface HmiGridBackgroundProps {
  width: number
  cols: number
  rows: number
  rowHeight: number
  margin: readonly [number, number]
  containerPadding?: readonly [number, number]
}

export function HmiGridBackground({
  width,
  cols,
  rows,
  rowHeight,
  margin,
  containerPadding = [0, 0],
}: HmiGridBackgroundProps) {
  const [marginX, marginY] = margin
  const [paddingX, paddingY] = containerPadding

  // 与 react-grid-layout 的列宽计算保持一致
  const columnWidth =
    (width - paddingX * 2 - marginX * (cols - 1)) / cols

  // 计算网格实际高度
  const height =
    paddingY * 2 +
    rows * rowHeight +
    (rows - 1) * marginY

  if (
    cols <= 0 ||
    rows <= 0 ||
    columnWidth <= 0 ||
    rowHeight <= 0
  ) {
    return null
  }

  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      className="pointer-events-none absolute inset-0"
      aria-hidden="true"
    >
      {Array.from({ length: rows }, (_, y) =>
        Array.from({ length: cols }, (_, x) => (
          <rect
            key={`${x}-${y}`}
            x={paddingX + x * (columnWidth + marginX)}
            y={paddingY + y * (rowHeight + marginY)}
            width={columnWidth}
            height={rowHeight}
            rx={4}
            fill="#3b82f6"
            fillOpacity={0.04}
            stroke="#3b82f6"
            strokeOpacity={0.3}
            strokeDasharray="4 4"
          />
        ))
      )}
    </svg>
  )
}
