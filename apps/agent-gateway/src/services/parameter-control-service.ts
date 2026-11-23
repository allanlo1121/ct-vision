
import type { TbmCode } from "@workspace/tbm-core/tbm"
import { parameterControlRepository } from "./parameter-control.repository"
import { realdataRepository } from "./realdata.repository"
import type { ParameterCode } from "@workspace/tbm-core/parameter"
import type { RingStatsSummary } from "../schemas/realdata"
import { parameterRepo } from "./parameter.repo"

export const DEFAULT_RING_PARAMETER_CODES: ParameterCode[] = [
    "b000000001", // 掘进状态
    "b000000002", // 拼装状态
    "s010102004", // 刀盘扭矩
    "s010109001", // 刀盘转速
    "s020901001", // 顶部土压
    "s050001001", // 总推进力
    "s050009003", // 推进速度
    "s050109001", // 贯入度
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

        // 1. 查询本环有效的参数控制规则
        const rules =
            await parameterControlRepository.findEffectiveRules(
                assignmentId,
                ringNo
            )

        // 2. 合并默认参数与 Control 参数，去重
        const parameterCodes: ParameterCode[] = [
            ...new Set<ParameterCode>([
                ...DEFAULT_RING_PARAMETER_CODES,
                ...rules.map((rule) => rule.parameter_code),
            ]),
        ]

        if (parameterCodes.length === 0) {
            return null
        }

        // 3. 并行获取参数元数据和单环统计数据
        const [parameterMetas, stats] = await Promise.all([
            parameterRepo.findByCodes(
                tbmCode,
                parameterCodes
            ),

            realdataRepository.getStatsByRing({
                assignmentId,
                ringNo,
                parameterCodes,
            }),
        ])

        // 4. 建立参数元数据映射
        const parameterMap = new Map(
            parameterMetas.map((parameter) => [
                parameter.parameter_code,
                parameter,
            ])
        )

        // 5. 建立 Control 规则映射
        const ruleMap = new Map(
            rules.map((rule) => [
                rule.parameter_code,
                rule,
            ])
        )

        // 6. 获取掘进、拼装状态统计
        const excavation = stats.find(
            (stat) => stat.parameter_code === EXCAVATION_CODE
        )

        const segmentErection = stats.find(
            (stat) => stat.parameter_code === SEGMENT_ERECTION_CODE
        )

        // 7. 计算各阶段时长
        const excavationSeconds =
            (excavation?.sample_count ?? 0) *
            SAMPLE_INTERVAL_SECONDS

        const segmentErectionSeconds =
            (segmentErection?.sample_count ?? 0) *
            SAMPLE_INTERVAL_SECONDS

        const totalSeconds =
            (excavation?.total_count ?? 0) *
            SAMPLE_INTERVAL_SECONDS

        const stoppedSeconds = Math.max(
            0,
            totalSeconds -
            excavationSeconds -
            segmentErectionSeconds
        )

        // 8. 组装普通参数统计结果
        const parameters = stats
            .filter(
                (stat) =>
                    stat.parameter_code !== EXCAVATION_CODE &&
                    stat.parameter_code !== SEGMENT_ERECTION_CODE
            )
            .map((stat) => {
                const meta = parameterMap.get(
                    stat.parameter_code
                )

                const rule = ruleMap.get(
                    stat.parameter_code
                )

                return {
                    parameter_code: stat.parameter_code,

                    // 优先采用设备参数名称（包含 custom_name）
                    // 缺失时使用规则名称，最后回退到编码
                    parameter_name:
                        meta?.parameter_name ??
                        rule?.parameter_name ??
                        stat.parameter_code,

                    // 优先采用设备参数单位
                    unit:
                        meta?.parameter_unit ??
                        rule?.parameter_unit ??
                        null,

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
                ringNo,
                excavationSeconds,
                segmentErectionSeconds,
                stoppedSeconds,
                totalSeconds,
            },
            parameters,
        }
    },
}



