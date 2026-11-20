import type { TbmAssignmentListItem } from "@workspace/tbm/assignment"

export type TbmAssignmentSidebarItem = Pick<
    TbmAssignmentListItem,
    "id" | "tbm_code" | "tbm_name" | "tunnel_name"
>
