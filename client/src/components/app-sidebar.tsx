import {
  LayoutDashboard,
  MapPin,
  TrendingUp,
  Scale,
  FileText,
  Upload,
  ChevronRight,
} from "lucide-react";
import { Link, useLocation } from "wouter";

import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarHeader,
  SidebarFooter,
} from "@/components/ui/sidebar";
import { Badge } from "@/components/ui/badge";

const menuItems = [
  {
    title: "Dashboard Home",
    url: "/",
    icon: LayoutDashboard,
    badge: null,
  },
  {
    title: "District Performance",
    url: "/districts",
    icon: MapPin,
    badge: null,
  },
  {
    title: "Drive Analytics",
    url: "/drives",
    icon: TrendingUp,
    badge: "7 Active",
  },
  {
    title: "Convictions",
    url: "/convictions",
    icon: Scale,
    badge: null,
  },
  {
    title: "Reports",
    url: "/reports",
    icon: FileText,
    badge: null,
  },
  {
    title: "Upload Data",
    url: "/upload",
    icon: Upload,
    badge: null,
  },
];

export function AppSidebar() {
  const [location] = useLocation();

  return (
    <Sidebar data-testid="sidebar-main">
      <SidebarHeader className="p-4 border-b border-sidebar-border">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-md bg-primary text-primary-foreground">
            <Scale className="h-5 w-5" />
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-semibold text-sidebar-foreground">
              Police Analytics
            </span>
            <span className="text-xs text-muted-foreground">
              Good Work Dashboard
            </span>
          </div>
        </div>
      </SidebarHeader>
      
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel className="text-xs uppercase tracking-wide px-4 py-2">
            Navigation
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {menuItems.map((item) => {
                const isActive = location === item.url;
                return (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton
                      asChild
                      className={
                        isActive ? "bg-sidebar-accent" : ""
                      }
                      data-testid={`nav-${item.title.toLowerCase().replace(/\s+/g, '-')}`}
                    >
                      <Link href={item.url}>
                        <item.icon className="h-4 w-4" />
                        <span className="flex-1">{item.title}</span>
                        {item.badge && (
                          <Badge
                            variant="secondary"
                            className="text-xs h-5 px-1.5"
                            data-testid={`badge-${item.title.toLowerCase().replace(/\s+/g, '-')}`}
                          >
                            {item.badge}
                          </Badge>
                        )}
                        {isActive && (
                          <ChevronRight className="h-4 w-4 text-primary" />
                        )}
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="p-4 border-t border-sidebar-border">
        <div className="text-xs text-muted-foreground">
          <p className="font-medium mb-1">CCTNS Integration</p>
          <p>Good Work Portal v2.0</p>
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}
