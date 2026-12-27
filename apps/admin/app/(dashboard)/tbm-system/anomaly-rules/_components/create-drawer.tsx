// "use client"
// import { useState } from "react"
// import {
//   Drawer,
//   DrawerContent,
//   DrawerDescription,
//   DrawerHeader,
//   DrawerTitle
// } from "@workspace/ui/components/drawer"
// import { DrawerTrigger } from "@workspace/ui/components/drawer"
// import { Button } from "@workspace/ui/components/button"
// import { Plus } from "lucide-react"

// import CreateForm from "./create-form"
// import { ENTITY } from "@/lib/tbm/parameter-control-default"


// interface CreateDrawerProps {
//   parameterCode: string
// }

// export function CreateDrawer({
//   parameterCode
// }: CreateDrawerProps) {
//   const [open, setOpen] = useState(false)
//   return (
//     <Drawer open={open} onOpenChange={setOpen}>
//       <DrawerTrigger
//         render={
//           <Button size="sm">
//             <Plus className="size-4" />
//             绑定{ENTITY.label}
//           </Button>
//         }
//       />
//       <DrawerContent>
//         <div className="mx-auto w-full max-w-3xl">
//           <DrawerHeader>
//             <DrawerTitle>新增{ENTITY.label}</DrawerTitle>
//             <DrawerDescription>
//               配置{ENTITY.label}的相关信息。
//             </DrawerDescription>
//           </DrawerHeader>

//           <div className="px-4 pb-6">
//             <CreateForm
//               parameterCode={parameterCode}
//               onSuccess={() => setOpen(false)}
//               onCancel={() => setOpen(false)}
//             />
//           </div>
//         </div>
//       </DrawerContent>
//     </Drawer>
//   )
// }
