

import type { AnomalyRuleItem, MeanDeviationConfig } from "@workspace/tbm-core/parameter"


// 检测结果
export type MeanDeviationResult = {
    status: "normal" | "suspicious" | "insufficient_data"
    current_value: number
    reference_value: number | null
    deviation: number | null
    sample_count: number
}

/**
 * 历史均值偏差检测
 *
 * 当前值与历史均值的绝对差超过阈值时，判定为疑似异常。
 */
export function evaluateMeanDeviation(
    currentValue: number,
    historyValues: number[],
    rule: AnomalyRuleItem
): MeanDeviationResult {
    const config = rule.config as MeanDeviationConfig

    // 1. 过滤无效历史数据
    const values = historyValues.filter(Number.isFinite)
    const sampleCount = values.length

    // 2. 检查最低样本数
    if (sampleCount < rule.min_samples) {
        return {
            status: "insufficient_data",
            current_value: currentValue,
            reference_value: null,
            deviation: null,
            sample_count: sampleCount,
        }
    }

    // 3. 计算历史均值
    const average =
        values.reduce((sum, value) => sum + value, 0) /
        sampleCount

    // 4. 计算当前值与历史均值的绝对偏差
    const deviation = Math.abs(currentValue - average)

    // 5. 判断疑似异常
    const isSuspicious = deviation > config.threshold

    return {
        status: isSuspicious ? "suspicious" : "normal",
        current_value: currentValue,
        reference_value: average,
        deviation,
        sample_count: sampleCount,
    }
}
