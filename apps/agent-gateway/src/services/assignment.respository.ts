import { supabase } from "../db/supabase"
import { tbmAssignmentAgentSchema } from "../schemas/assignment"
import { assertNoError } from "@workspace/supabase/errors"


import { TbmCode } from "@workspace/tbm-core"


export const assignmentRepository = {
    async findById(id: string) {
        // Supabase 查询
        const { data, error } = await supabase
            .schema("tbm")
            .from("v_assignment_context")
            .select("*")
            .eq("id", id)
            .is("end_date", null)
            .maybeSingle()
        assertNoError(error)
        return tbmAssignmentAgentSchema.parse(data ?? [])
    },

    async findByTbmCodes(tbmCodes: TbmCode[], activeOnly: boolean = true) {
        // Supabase 查询
        if (activeOnly) {
            // 查询当前活跃的施工任务
            const { data, error } = await supabase
                .schema("tbm")
                .from("v_assignment_context")
                .select("*")
                .in("tbm_code", tbmCodes)
                .is("end_date", null)
                .maybeSingle()
            assertNoError(error)
            return tbmAssignmentAgentSchema.parse(data ?? [])
        } else {
            // 查询所有施工任务
            const { data, error } = await supabase
                .schema("tbm")
                .from("assignments")
                .select("*")
                .in("tbm_code", tbmCodes)
            assertNoError(error)
            return tbmAssignmentAgentSchema.array().parse(data ?? [])
        }
    },

    async findByDateRange(tbmCodes: TbmCode[] | undefined, startDate: string, endDate: string) {
        // Supabase 查询
        // 1. 处理默认日期（北京时间）
        const today = new Intl.DateTimeFormat("en-CA", {
            timeZone: "Asia/Shanghai",
            year: "numeric",
            month: "2-digit",
            day: "2-digit",
        }).format(new Date())

        startDate = startDate ?? today
        endDate = endDate ?? startDate

        // 2. 参数验证
        if (startDate > endDate) {
            throw new Error("结束日期不能早于开始日期")
        }

        // 3. 构建查询
        let query = supabase
            .schema("tbm")
            .from("v_assignment_context")
            .select("*")
            .lte("start_date", endDate)
            .or(`end_date.is.null,end_date.gte.${startDate}`)

        // 4. 指定 TBM 时才筛选
        if (tbmCodes?.length) {
            query = query.in("tbm_code", tbmCodes)
        }

        // 5. 执行查询
        const { data, error } = await query
            .order("start_date", { ascending: false })
        assertNoError(error)
        return tbmAssignmentAgentSchema.array().parse(data ?? [])
    },
}
