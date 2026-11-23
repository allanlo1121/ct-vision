
import type {
    TbmParameterRepository,
    TbmParameterWithBase,
    ImportTbmParameterInput,
    TbmParameter,
} from "@workspace/tbm-core/parameter"


export interface AdminTbmParameterRepository extends TbmParameterRepository {


    findByTbmCode(tbmCode: string, subsystemCode: string | null): Promise<TbmParameterWithBase[]>

    // findByParameterCode(tbmCode: string, parameterCode: string): Promise<TbmParameterWithBase | null>

    syncTbmRealdataTable(tbmCode: string): Promise<void>

    import(tbmCode: string, input: ImportTbmParameterInput[]): Promise<void>
}