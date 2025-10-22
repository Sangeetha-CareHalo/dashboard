import { logo, logoWhite } from "@/assets";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import { NavLink } from "react-router-dom";
import {
  MdOutlineDashboard,
  MdOutlineArticle,
  MdOutlineCategory,
  MdLogout,
  MdOutlineVideoCameraFront,
} from "react-icons/md";
import { FaRegUser } from "react-icons/fa";
import { useTheme } from "./theme-provider";
import useLogout from "@/hooks/useLogout";

const items = [
  {
    title: "Dashboard",
    url: "/dashboard",
    icon: MdOutlineDashboard,
  },
  {
    title: "Blog Management",
    url: "/dashboard/blog-management",
    icon: MdOutlineArticle,
  },
  {
    title: "Category Management",
    url: "/dashboard/category-management",
    icon: MdOutlineCategory,
  },
  {
    title: "Webinar Management",
    url: "/dashboard/webinars-management",
    icon: MdOutlineVideoCameraFront,
  },
  {
    title: "Profile",
    url: "/dashboard/profile",
    icon: FaRegUser,
  },
  {
    title: "Logout",
    url: "/dashboard/logout",
    icon: MdLogout,
  },
];

export function AppSidebar() {
  const { theme } = useTheme();
  const { handleLogout } = useLogout();

  return (
    <Sidebar className="custom-sidebar">
      <SidebarHeader className="h-18 border-b border-sidebar-border">
        <img
          src={theme === "dark" ? logoWhite : logo}
          className="w-24 object-contain mx-auto mb-4 mt-2"
          alt="Logo"
        />
      </SidebarHeader>
      <SidebarContent className="overflow-y-auto mt-4 px-3">
        <SidebarMenu>
          {items.map((item) => (
            <SidebarMenuItem key={item.title}>
              <SidebarMenuButton
                className="px-3 hover:bg-secondary hover:text-secondary-foreground"
                asChild
              >
                {item.title === "Logout" ? (
                  <button onClick={handleLogout} className="cursor-pointer">
                    <span>
                      <item.icon className="h-4.5 w-4.5" />
                    </span>
                    <span>{item.title}</span>
                  </button>
                ) : (
                  <NavLink to={item.url} end={item.url === "/dashboard"}>
                    <span>
                      <item.icon className="h-4.5 w-4.5" />
                    </span>
                    <span>{item.title}</span>
                  </NavLink>
                )}
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter />
    </Sidebar>
  );
}
