import type { TbmAssignmentListRow } from "@workspace/tbm/tbm"

export type TbmAssignmentSidebarItem = Pick<
    TbmAssignmentListRow,
    "id" | "tbm_code" | "tbm_name" | "tunnel_name"
>
