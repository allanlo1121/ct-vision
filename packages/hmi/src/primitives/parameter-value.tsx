export type ParameterValueProps = {
  x: number
  y: number

  label?: string
  value?: number | string | null
  unit?: string
  digits?: number

  labelFontSize?: number
  valueFontSize?: number
  unitFontSize?: number

  color?: string

  align?: "start" | "middle" | "end"
  layout?: "horizontal" | "vertical"
}

export function ParameterValue({
  x,
  y,
  label,
  value,
  unit,
  digits = 0,

  labelFontSize = 11,
  valueFontSize = 18,
  unitFontSize = 10,

  color,
  align = "middle",
  layout = "vertical",
}: ParameterValueProps) {
  const displayValue =
    value === null ||
    value === undefined ||
    (typeof value === "number" && !Number.isFinite(value))
      ? "--"
      : typeof value === "number"
        ? value.toFixed(digits)
        : value

  const isVertical = layout === "vertical"

  return (
    <g
      transform={`translate(${x}, ${y})`}
      className="select-none"
    >
      {isVertical ? (
        <>
          {label && (
            <text
              x={0}
              y={0}
              textAnchor={align}
              fontSize={labelFontSize}
              className="fill-muted-foreground"
            >
              {label}
            </text>
          )}

          <text
            x={0}
            y={label ? valueFontSize + 5 : 0}
            textAnchor={align}
            fontSize={valueFontSize}
            fontWeight={600}
            fill={color}
            className={
              color
                ? "tabular-nums"
                : "fill-foreground tabular-nums"
            }
          >
            {displayValue}
          </text>

          {unit && (
            <text
              x={0}
              y={
                (label ? valueFontSize + 5 : 0) +
                unitFontSize +
                5
              }
              textAnchor={align}
              fontSize={unitFontSize}
              className="fill-muted-foreground"
            >
              {unit}
            </text>
          )}
        </>
      ) : (
        <text x={0} y={0} textAnchor={align}>
          {label && (
            <tspan
              fontSize={labelFontSize}
              className="fill-muted-foreground"
            >
              {label}
              {"  "}
            </tspan>
          )}

          <tspan
            fontSize={valueFontSize}
            fontWeight={600}
            fill={color}
            className={
              color
                ? "tabular-nums"
                : "fill-foreground tabular-nums"
            }
          >
            {displayValue}
          </tspan>

          {unit && (
            <tspan
              fontSize={unitFontSize}
              className="fill-muted-foreground"
            >
              {" "}
              {unit}
            </tspan>
          )}
        </text>
      )}
    </g>
  )
}