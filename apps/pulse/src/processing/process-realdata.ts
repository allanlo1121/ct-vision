// processing/realdata/process-realdata.ts

import type { TbmRealData } from "../types"
import { tbmRealtimeContextStore } from "../context"
import { processRingPhase } from "./ring-phase/process"
import { processParameterAlarms } from "./parameter-alarm/"

import { reportProcessingError } from "./processing-error/report-processing-error"
import { processRing } from "./ring-no"
import { processGuidanceAlarms } from "./guidance-alarm/processor"

export async function processRealdata(
  tbmCode: string,
  data: TbmRealData
): Promise<void> {
  // 1. 获取设备上下文
  const context = tbmRealtimeContextStore.get(tbmCode)

  if (!context) {
    console.warn("TBM context not found", { tbmCode })
    await reportProcessingError({
      tbmCode,
      assignment: undefined,
      errorCode: "INVALID_TBM_CODE",
      errorMessage: `TBM编码无效: ${tbmCode}`,
      occurredAt: new Date().toISOString(),
    })
    return
  }

  // 2. 校验采样时间
  const { sampledAtMs, values } = data
  if (sampledAtMs === null || !Number.isFinite(sampledAtMs)) {
    //采集错误，采样时间无效
    await reportProcessingError({
      tbmCode,
      assignment: context?.assignment,
      errorCode: "INVALID_SAMPLED_AT",
      errorMessage: `采样时间无效: ${sampledAtMs}`,
      occurredAt: new Date().toISOString(),
    })
    return
  }

  const sampledAt = new Date(data.sampledAtMs).toISOString()

  const { assignment } = context

  // console.log("assignment",assignment)

  // 3. 处理环号
  const ringResult = await processRing(assignment, values)
  if (!ringResult.valid) {
    console.error("Ring validation failed", {
      tbmCode,
      ringNo: ringResult.ringNo,
      errorCode: ringResult.errorCode,
    })
    return
  }

  //4. 处理掘进状态

  const ringPhaseResult = await processRingPhase(
    assignment,
    ringResult.ringNo,
    values,
    sampledAt
  )

  if (ringPhaseResult.valid === false) {
    console.error("Ring phase validation failed", {
      tbmCode,
      ringNo: ringResult.ringNo,
      errorCode: ringPhaseResult.errorCode,
    })
    return
  }

  // console.log("[Pulse] Ring phase result:", ringPhaseResult.phaseType)

  const alarmInput = {
    context,
    values,
    ringNo: ringResult.ringNo,
    chainage: ringPhaseResult.chainage,
    sampledAt,
  }

  const isExcavation = ringPhaseResult.phaseType === "excavation"

  // 6. 报警处理（仅掘进阶段）

  // const alarmTask =
  //   ringPhaseResult.phaseType === "excavation"
  //     ? runProcessor("parameter-alarm", tbmCode, () =>
  //         processParameterAlarms({
  //           context,
  //           values,
  //           ringNo: ringResult.ringNo,
  //           chainage: ringPhaseResult.chainage,
  //           sampledAt,
  //         })
  //       )
  //     : Promise.resolve()

  // 7. 导向数据异常及姿态报警
  const guidanceAlarmTask =
    ringPhaseResult.phaseType === "excavation"
      ? runProcessor("guidance-alarm", tbmCode, () =>
          processGuidanceAlarms(alarmInput)
        )
      : Promise.resolve()

  // 8. 气体检测报警
  // const gasAlarmTask = runProcessor("gas-alarm", tbmCode, () =>
  //   processGasAlarms(alarmInput)
  // )

  // 7. 等待各业务模块执行完成
  await Promise.all([guidanceAlarmTask])
}

async function runProcessor(
  name: string,
  tbmCode: string,
  processor: () => Promise<unknown>
): Promise<void> {
  try {
    await processor()
  } catch (error) {
    console.error("TBM processor failed", {
      tbmCode,
      processor: name,
      error,
    })
  }
}
