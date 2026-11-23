
import { TbmCode } from "@workspace/tbm-core"
import { assignmentRepository } from "./assignment.respository"


export const assignmentService = {
    // 查询指定日期范围内有效的施工任务
    async listByDateRange(input: {
        tbmCodes?: TbmCode[]
        startDate: string
        endDate: string
    }) {
        return assignmentRepository.findByDateRange(input.tbmCodes, input.startDate, input.endDate)
    },

    // 获取指定日期正在施工的任务
    async listActiveOnDate(input: {
        tbmCodes?: TbmCode[]
        date: string
    }) {
        return this.listByDateRange({
            tbmCodes: input.tbmCodes,
            startDate: input.date,
            endDate: input.date,
        })
    },
}