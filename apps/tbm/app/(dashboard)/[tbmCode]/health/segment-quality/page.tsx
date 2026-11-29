import { MenuPageExample } from "@/app/(dashboard)/[tbmCode]/_components/menu-page-example"

export default async function Page({
  params,
}: {
  params: Promise<{ tbmCode: string }>
}) {
  const { tbmCode } = await params
  return (
    <MenuPageExample
      title={"管片质量"}
      category={"健康评估"}
      description={"管片质量的业务概览与工作记录，当前展示页面外观案例。"}
      tbmCode={tbmCode}
      items={[{ title: "管片质量", href: "/health/segment-quality" }]}
    />
  )
}
