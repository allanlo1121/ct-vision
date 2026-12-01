import { MenuPageExample } from "@/app/(dashboard)/[tbmCode]/_components/menu-page-example"

export default async function Page({
  params,
}: {
  params: Promise<{ tbmCode: string }>
}) {
  const { tbmCode } = await params
  return (
    <MenuPageExample
      title={"视频监控"}
      category={"远程监控"}
      description={"视频监控的业务概览与工作记录，当前展示页面外观案例。"}
      tbmCode={tbmCode}
      items={[
        { title: "状态监控", href: "/monitor/status" },
        { title: "视频监控", href: "/monitor/video" },
      ]}
    />
  )
}
