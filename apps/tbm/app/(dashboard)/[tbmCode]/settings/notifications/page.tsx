import { MenuPageExample } from "@/app/(dashboard)/[tbmCode]/_components/menu-page-example"

export default async function Page({
  params,
}: {
  params: Promise<{ tbmCode: string }>
}) {
  const { tbmCode } = await params
  return (
    <MenuPageExample
      title={"消息推送设定"}
      category={"系统设置"}
      description={"消息推送设定的业务概览与工作记录，当前展示页面外观案例。"}
      tbmCode={tbmCode}
      items={[
        { title: "消息推送设定", href: "/settings/notifications" },
        { title: "项目配置", href: "/settings/projects" },
        { title: "设备配置", href: "/settings/equipment" },
        { title: "预警设置", href: "/settings/warnings" },
      ]}
    />
  )
}
