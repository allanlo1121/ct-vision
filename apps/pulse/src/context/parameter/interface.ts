
import { TbmCode } from "@workspace/tbm-core"
import type { NotificationPolicyBase, TbmParameterWithBase } from "@workspace/tbm-core/parameter"
export interface ParameterRepository {
    listProcessingEnabled(TbmCodes: TbmCode[]): Promise<TbmParameterWithBase[]>

}


export interface NotificationPolicyRepository {
    findApplicable(tbmCodes: TbmCode[], parameterCodes: string[]): Promise<NotificationPolicyBase[]>
}