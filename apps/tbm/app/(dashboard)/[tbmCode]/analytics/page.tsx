import { MenuPageExample } from "@/app/(dashboard)/[tbmCode]/_components/menu-page-example"

export default async function Page({
  params,
}: {
  params: Promise<{ tbmCode: string }>
}) {
  const { tbmCode } = await params
  return (
    <MenuPageExample
      title={"大数据分析"}
      category={"大数据分析"}
      description={"大数据分析的业务概览与工作记录，当前展示页面外观案例。"}
      tbmCode={tbmCode}
      items={[
        { title: "数据统计", href: "/analytics/statistics" },
        { title: "历史档案", href: "/analytics/history" },
        { title: "时效分析", href: "/analytics/efficiency" },
      ]}
    />
  )
}
