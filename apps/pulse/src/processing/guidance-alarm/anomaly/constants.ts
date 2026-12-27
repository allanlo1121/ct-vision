export const ANOMALY_CONFIG = {
  // 最大历史有效样本数
  maxSamples: 30,

  // 历史样本有效时间窗口
  windowSeconds: 60 * 5,

  // 历史样本窗口大小
  windowSamples: 30,

  observationSeconds: 60 * 60 * 2,

  // 最小基线样本数
  minSamples: 18,

  // MAD 倍数
  madMultiplier: 3,

  // 最小偏差判断阈值
  minDeviation: 15,

  // 相邻采样点最大变化量
  jumpThreshold: 20,

  // 恢复偏差阈值
  recoveryThreshold: 15,

  // 持续异常升级时间
  persistenceSeconds: 300,

  // 连续恢复采样次数
  recoverySamples: 2,
} as const
