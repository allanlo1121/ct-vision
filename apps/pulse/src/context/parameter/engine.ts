import {
  parameterRepository,
  thresholdRuleRepository,
  notificationPolicyRepository,
  anomalyRuleRepository
} from "./repository"
import { tbmRealtimeContextStore } from "../store"


import {
  buildParameterContexts
} from "./build"

export class ParameterEngine {
  async start(): Promise<void> {
    await this.refreshAll()
  }
  async refreshAll(): Promise<void> {
    const contexts = tbmRealtimeContextStore.values()

    const tbmCodes = contexts.map(
      (context) => context.assignment.tbm_code
    )

    if (tbmCodes.length === 0) return

    // 1. 加载参数基础信息
    const parameterRows =
      await parameterRepository.listProcessingEnabled(tbmCodes)

    console.log("Loaded parameter rows:", parameterRows)

    const parameterCodes = [
      ...new Set(
        parameterRows.map((row) => row.parameter_code)
      ),
    ]

    if (parameterCodes.length === 0) {
      // 仍然需要清空旧配置，不能直接 return
      for (const tbmCode of tbmCodes) {
        tbmRealtimeContextStore.updateParameters(tbmCode, [])
      }
      return
    }

    // 2. 并行加载规则与通知策略
    const [thresholdRows, anomalyRuleRows, notificationPolicies] =
      await Promise.all([
        thresholdRuleRepository.findByTbmCodes(tbmCodes),
        anomalyRuleRepository.findByParameterCodes(
          parameterCodes
        ),
        notificationPolicyRepository.findApplicable(
          tbmCodes,
          parameterCodes
        ),
      ])

    // 3. 组装完整配置
    const contextsByTbm = buildParameterContexts(
      tbmCodes,
      parameterRows,
      thresholdRows,
      anomalyRuleRows,
      notificationPolicies
    )

    // 4. 更新 Context
    for (const tbmCode of tbmCodes) {
      tbmRealtimeContextStore.updateParameters(
        tbmCode,
        Object.values(contextsByTbm.get(tbmCode) ?? {})
      )
    }
  }
  async refresh(tbmCode: string): Promise<void> {
    // 1. 加载参数基础信息
    const parameterRows =
      await parameterRepository.listProcessingEnabled([tbmCode])

    const parameterCodes = [
      ...new Set(
        parameterRows.map((row) => row.parameter_code)
      ),
    ]

    if (parameterCodes.length === 0) {
      // 仍然需要清空旧配置，不能直接 return
      tbmRealtimeContextStore.updateParameters(tbmCode, [])
      return
    }

    // 2. 并行加载规则与通知策略
    const [thresholdRows, anomalyRuleRows, notificationPolicies] =
      await Promise.all([
        thresholdRuleRepository.findByTbmCodes([tbmCode]),
        anomalyRuleRepository.findByParameterCodes(
          parameterCodes
        ),
        notificationPolicyRepository.findApplicable(
          [tbmCode],
          parameterCodes
        ),
      ])

    // 3. 组装完整配置
    const contextsByTbm = buildParameterContexts(
      [tbmCode],
      parameterRows,
      thresholdRows,
      anomalyRuleRows,
      notificationPolicies,

    )

    // 4. 更新 Context
    tbmRealtimeContextStore.updateParameters(
      tbmCode,
      Object.values(contextsByTbm.get(tbmCode) ?? {})
    )
  }
  async refreshByAssignmentId(assignmentId: string): Promise<void> {
    const context = tbmRealtimeContextStore.getByAssignmentId(assignmentId)
    if (!context) return

    await this.refresh(context.assignment.tbm_code)
  }
}

export const parameterEngine = new ParameterEngine()
