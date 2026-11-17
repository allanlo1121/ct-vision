import type { CodeNameOption } from "@workspace/shared"


export interface ProjectOptions {
  projectTypeOptions: CodeNameOption[],
  managementModeOptions: CodeNameOption[],
  regionOptions: CodeNameOption[],
  projectSubTypeOptions: CodeNameOption[],
  unitTypeOptions: CodeNameOption[],
}


export interface EngineeringTreeUnit {
  id: string
  name: string
}

export interface EngineeringTreeProject {
  id: string
  name: string
  units: EngineeringTreeUnit[]
}
