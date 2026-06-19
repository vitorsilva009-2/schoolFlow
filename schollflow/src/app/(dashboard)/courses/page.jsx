import { AppSidebar } from "@/components/app-sidebar"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import { Separator } from "@/components/ui/separator"
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar"
import Image from "next/image"
import Link from "next/link"
const user = {
  "name": "João",
  
  "img": '/Cesar.png'
}

export default function Page() {
  return (
    <SidebarProvider defaultOpen='false'>
      <AppSidebar alt="Initial Dashboard" />
      <SidebarInset>
        <header className="flex w-full h-16  shrink-0 items-center gap-2 border-b">
          <div className=" flex items-center gap-2 px-3 ml-10">

            <Separator
              orientation="vertical"
              className="mx-4 data-vertical:h-4 data-vertical:self-auto" />
            <Breadcrumb>
              <BreadcrumbList>
                <BreadcrumbItem className="md:block">

                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
          
           
          </div>
        </header>
        <div className="flex flex-1 flex-col gap-4 p-4">
         

        </div>
      </SidebarInset>

    </SidebarProvider >
  );
}
