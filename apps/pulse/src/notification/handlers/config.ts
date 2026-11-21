export const ALARM_NOTIFICATION_CONFIG = {
    // 原始数据采样周期
    sampleIntervalMs: 10_000,

    // 历史数据分析窗口
    analysisWindowMs: 5 * 60_000,

    // 最低有效样本数
    minSampleCount: 24,

    // 至少覆盖 4 分钟
    minCoverageMs: 4 * 60_000,

    // 当前值与历史平均值的最大允许偏差
    maxDeviation: 20,

    // 当前值与历史平均值的报警的最小偏差
    minDeviation: 10,

    // 普通报警固定去重窗口
    dedupWindowMs: 6 * 10 * 60_000,
} as const