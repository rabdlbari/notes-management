import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { NavUser } from "@/components/nav-user";
import { Home, NotebookPen, Search, Settings } from "lucide-react";
import Link from "next/link";

import ThemeChanger from "./theme-changer";
import { getAllUserNotes } from "@/app/actions";
import CollapsibleSidebarGroup from "./collapsible-sidebar-group";

const items = [
  {
    title: "Home",
    url: "/",
    icon: Home,
  },
  {
    title: "Create New Note",
    url: "/new",
    icon: NotebookPen,
  },
  {
    title: "Search Notes",
    url: "/search",
    icon: Search,
  },
  {
    title: "Settings",
    url: "/settings",
    icon: Settings,
  },
];

export default async ({ user }: any) => {
  const { data, error } = await getAllUserNotes();
  if (error) return <p>Error accured: {`${error}`}</p>;
  const notes = data;
  return (
    <Sidebar className="border-none" collapsible="icon">
      <SidebarHeader>
        <SidebarTrigger />
        {/* <span className="text-2xl font-medium">Notin</span> */}
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Application</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {items.map((item, idx) => (
                <SidebarMenuItem key={idx}>
                  <SidebarMenuButton asChild>
                    <Link href={item.url}>
                      <item.icon />
                      <span>{item.title}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
        <CollapsibleSidebarGroup>
          <SidebarGroup>
            <SidebarGroupLabel>Notes</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {notes.map((note) => (
                  <SidebarMenuItem key={note.id}>
                    <SidebarMenuButton asChild>
                      <Link href={`/note/${note.id}`}>
                        {/* <note.icon /> */}
                        {note.title}
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        </CollapsibleSidebarGroup>
      </SidebarContent>
      <SidebarFooter>
        <ThemeChanger />
        <NavUser user={user} />
      </SidebarFooter>
    </Sidebar>
  );
};
