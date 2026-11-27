export const parameterPanelStyles = {
  // 主标题、横向列标题
  header:
    "bg-blue-100 text-primary dark:bg-blue-950",

  // 纵向参数名称
  label:
    "bg-blue-50 text-muted-foreground dark:bg-blue-950/40",

  // 数值单元格：跟随网页主题背景
  value:
    "bg-card text-primary",

  // 标题单元格边框
  labelBorder:
    "border-border",

  // 数值单元格边框
  valueBorder:
    "border-border",

  // 参数单位
  unit:
    "text-muted-foreground",

  // 标题区域中的单位
  labelUnit:
    "text-muted-foreground",

  // 数值字体
  valueFont:
    "font-mono font-semibold tabular-nums",
} as const