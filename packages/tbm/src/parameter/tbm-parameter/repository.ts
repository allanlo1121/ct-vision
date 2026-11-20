
import type {
  TbmParameter,
  CreateTbmParameterInput,
  UpdateTbmParameterInput
} from "./schema"


export interface TbmParameterRepository {
  find(id: number): Promise<TbmParameter | null>

  create(input: CreateTbmParameterInput): Promise<void>

  update(id: number, input: UpdateTbmParameterInput): Promise<void>

  delete(id: number): Promise<void>

}