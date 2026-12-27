import { ParameterHistory, ParameterSample } from "./types"
import { ANOMALY_CONFIG } from "./constants"

const historyStore = new Map<string, ParameterHistory>()

function getHistoryKey(assignmentId: string, parameterCode: string): string {
  return `${assignmentId}:${parameterCode}`
}

export const parameterHistoryStore = {
  get(assignmentId: string, parameterCode: string): ParameterHistory {
    const key = getHistoryKey(assignmentId, parameterCode)

    let history = historyStore.get(key)

    if (!history) {
      history = {
        samples: [],
        initializedAt: null,
        lastSampledAt: null,
        anomaly: null,
      }

      historyStore.set(key, history)
    }

    return history
  },

  addSample(history: ParameterHistory, sample: ParameterSample): void {
    // 历史窗口重新初始化
    if (history.initializedAt === null) {
      history.initializedAt = sample.sampledAt
    }

    history.samples.push(sample)

    if (history.samples.length > ANOMALY_CONFIG.windowSamples) {
      history.samples.splice(
        0,
        history.samples.length - ANOMALY_CONFIG.windowSamples
      )
    }
  },

  isObserving(
    assignmentId: string,
    parameterCodes: readonly string[],
    sampledAt: string
  ): boolean {
    const timestamp = Date.parse(sampledAt)

    if (!Number.isFinite(timestamp)) return true

    return parameterCodes.some((parameterCode) => {
      const history = this.get(assignmentId, parameterCode)

      if (history.initializedAt === null) {
        return true
      }

      const initializedTimestamp = Date.parse(history.initializedAt)

      if (!Number.isFinite(initializedTimestamp)) {
        return true
      }

      return (
        timestamp - initializedTimestamp <
        ANOMALY_CONFIG.observationSeconds * 1000
      )
    })
  },

  delete(assignmentId: string, parameterCode: string): void {
    historyStore.delete(getHistoryKey(assignmentId, parameterCode))
  },

  clearAssignment(assignmentId: string): void {
    for (const key of historyStore.keys()) {
      if (key.startsWith(`${assignmentId}:`)) {
        historyStore.delete(key)
      }
    }
  },

  clear(): void {
    historyStore.clear()
  },
}
