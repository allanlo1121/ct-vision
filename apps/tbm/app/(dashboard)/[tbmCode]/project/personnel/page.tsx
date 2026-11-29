import { MenuPageExample } from "@/app/(dashboard)/[tbmCode]/_components/menu-page-example"

export default async function Page({
  params,
}: {
  params: Promise<{ tbmCode: string }>
}) {
  const { tbmCode } = await params
  return (
    <MenuPageExample
      title={"人员管理"}
      category={"项目管理"}
      description={"人员管理的业务概览与工作记录，当前展示页面外观案例。"}
      tbmCode={tbmCode}
      items={[
        { title: "首页", href: "/project/home" },
        { title: "区间概况", href: "/project/tunnels" },
        { title: "进度管理", href: "/project/progress" },
        { title: "人员管理", href: "/project/personnel" },
        { title: "工序管理", href: "/project/procedures" },
        { title: "地质信息", href: "/project/geology" },
      ]}
    />
  )
}
