import { MenuPageExample } from "@/app/(dashboard)/[tbmCode]/_components/menu-page-example"

export default async function Page({
  params,
}: {
  params: Promise<{ tbmCode: string }>
}) {
  const { tbmCode } = await params
  return (
    <MenuPageExample
      title={"设备履历"}
      category={"资料中心"}
      description={"设备履历的业务概览与工作记录，当前展示页面外观案例。"}
      tbmCode={tbmCode}
      items={[
        { title: "设备履历", href: "/resources/equipment-history" },
        { title: "文档管理", href: "/resources/documents" },
      ]}
    />
  )
}
