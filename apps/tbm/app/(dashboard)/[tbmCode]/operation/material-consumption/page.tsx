import { MenuPageExample } from "@/app/(dashboard)/[tbmCode]/_components/menu-page-example"

export default async function Page({
  params,
}: {
  params: Promise<{ tbmCode: string }>
}) {
  const { tbmCode } = await params
  return (
    <MenuPageExample
      title={"材料消耗"}
      category={"运维管理"}
      description={"材料消耗的业务概览与工作记录，当前展示页面外观案例。"}
      tbmCode={tbmCode}
      items={[
        { title: "停机申报", href: "/operation/shutdowns" },
        { title: "渣土体积", href: "/operation/muck-volume" },
        { title: "拼装管理", href: "/operation/segment-erection" },
        { title: "材料消耗", href: "/operation/material-consumption" },
        { title: "盾尾间隙", href: "/operation/tail-clearance" },
        { title: "油品消耗", href: "/operation/oil-consumption" },
        { title: "故障管理", href: "/operation/faults" },
      ]}
    />
  )
}
