import type { TbmParameterValues } from "@workspace/hmi/types"

export function createMockThrustData(): TbmParameterValues {
  return {
    // 推进系统汇总参数
    s050001001: random(28000, 30000, 0),
    s050009003: random(32, 38, 1),
    s050109001: random(10, 15, 1),
    s010109001: random(2, 3.5, 2),

    // A区参数
    s050001019: random(1500, 1550, 0),
    s050001010: random(17, 20, 1),
    s050006020: random(32, 38, 1),

    // B区参数
    s050001020: random(1500, 1550, 0),
    s050001011: random(17, 20, 1),
    s050006021: random(32, 38, 1),

    // C区参数
    s050001021: random(1500, 1550, 0),
    s050001012: random(17, 20, 1),
    s050006022: random(32, 38, 1),

    // D区参数
    s050001022: random(1500, 1550, 0),
    s050001013: random(17, 20, 1),
    s050006023: random(32, 38, 1),
  }
}

function random(min: number, max: number, digits = 1) {
  return Number((min + Math.random() * (max - min)).toFixed(digits))
}
