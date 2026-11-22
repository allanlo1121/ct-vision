
import type { TbmCode } from "@workspace/tbm/tbm"
import { parameterControlRepository } from "./parameter-control.repository"
import { realdataRepository } from "./realdata.repository"
import type { ParameterCode } from "@workspace/tbm/parameter"
import type { RingStatsSummary } from "../schemas/realdata"


export const DEFAULT_RING_PARAMETER_CODES: ParameterCode[] = [
    "b000000001", // 掘进状态
    "b000000002", // 拼装状态
    "s010102004", // 刀盘扭矩
    "s010109001",//刀盘转速
    "s020901001",//顶部土压
    "s050001001",//总推进力
    "s050009003",//推进速度
    "s050109001"//贯入度
    // 后续添加其他必查参数
]

const EXCAVATION_CODE = "b000000001"
const SEGMENT_ERECTION_CODE = "b000000002"
const SAMPLE_INTERVAL_SECONDS = 10



export const parameterControlService = {
    async getRingStats(input: {
        tbmCode: TbmCode
        assignmentId: string
        ringNo: number
    }): Promise<RingStatsSummary | null> {
        const { tbmCode, assignmentId, ringNo } = input

        // 1. 获取本环需要统计的参数和有效控制规则
        const rules =
            await parameterControlRepository.findEffectiveRules(
                assignmentId,
                ringNo
            )


        // 2. 合并默认参数与 Control 参数，并去重
        const parameterCodes: ParameterCode[] = [
            ...new Set<ParameterCode>([
                ...DEFAULT_RING_PARAMETER_CODES,
                ...rules.map(rule => rule.parameter_code),
            ]),
        ]

        // 3. 没有需要查询的参数才返回
        if (parameterCodes.length === 0) {
            return null
        }

        // 3. RPC 一次获取所有参数统计
        const stats = await realdataRepository.getStatsByRing({
            assignmentId,
            ringNo,
            parameterCodes,
        })

        // 1. 建立 Control 规则映射
        const ruleMap = new Map(
            rules.map(rule => [rule.parameter_code, rule])
        )

        // 2. 提取掘进、拼装状态
        const excavation = stats.find(
            stat => stat.parameter_code === EXCAVATION_CODE
        )

        const segmentErection = stats.find(
            stat => stat.parameter_code === SEGMENT_ERECTION_CODE
        )


        // 1. 掘进时长
        const excavationSeconds =
            (excavation?.sample_count ?? 0) * SAMPLE_INTERVAL_SECONDS

        // 2. 拼装时长
        const segmentErectionSeconds =
            (segmentErection?.sample_count ?? 0) * SAMPLE_INTERVAL_SECONDS

        // 3. 整环总时长
        const totalSeconds =
            (excavation?.total_count ?? 0) * SAMPLE_INTERVAL_SECONDS

        // 4. 停机时长
        const stoppedSeconds = Math.max(
            0,
            totalSeconds - excavationSeconds - segmentErectionSeconds
        )



        // 4. 过滤状态参数，处理普通参数
        const parameters = stats
            .filter(
                stat =>
                    stat.parameter_code !== EXCAVATION_CODE &&
                    stat.parameter_code !== SEGMENT_ERECTION_CODE
            )
            .map(stat => {
                const rule = ruleMap.get(stat.parameter_code)

                return {
                    parameter_code: stat.parameter_code,

                    // 无 Control 时先使用参数编码作为名称
                    // 更推荐从参数主数据查询真实名称
                    parameter_name: rule?.parameter_name ?? stat.parameter_code,
                    unit: rule?.parameter_unit ?? null,

                    // RPC 已统一使用绝对值统计
                    stats: {
                        avg: stat.avg,
                        min: stat.min,
                        max: stat.max,
                        non_zero_avg: stat.non_zero_avg,
                        sample_count: stat.sample_count,
                        total_count: stat.total_count,
                    },

                    // Control 作为可选附加信息
                    control: rule
                        ? {
                            min_value: rule.min_value,
                            max_value: rule.max_value,
                            aggregation: rule.aggregation,
                            exclude_zero: rule.exclude_zero,
                        }
                        : null,
                }
            })

        return {
            ring: {
                ringNo: ringNo,
                excavationSeconds: excavationSeconds,
                segmentErectionSeconds: segmentErectionSeconds,
                stoppedSeconds: stoppedSeconds,
                totalSeconds: totalSeconds,
            },
            parameters,

        }
    },
}



