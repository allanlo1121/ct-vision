import { MenuPageExample } from "@/app/(dashboard)/[tbmCode]/_components/menu-page-example"

export default async function Page({
  params,
}: {
  params: Promise<{ tbmCode: string }>
}) {
  const { tbmCode } = await params
  return (
    <MenuPageExample
      title={"地质风险源预警"}
      category={"风险预警"}
      description={"地质风险源预警的业务概览与工作记录，当前展示页面外观案例。"}
      tbmCode={tbmCode}
      items={[
        { title: "关键参数预警", href: "/warning/parameters" },
        { title: "沉降预警", href: "/warning/settlement" },
        { title: "地质风险源预警", href: "/warning/geology" },
      ]}
    />
  )
}
