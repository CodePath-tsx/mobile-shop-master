import {
  LayoutDashboard, ShoppingCart, Package, TrendingUp,
  Wrench, Settings, Zap, RotateCcw, FileText, Boxes, SlidersHorizontal
} from "lucide-react";
import { NavLink } from "@/components/NavLink";
import { useLocation } from "react-router-dom";

const NAV_ITEMS = [
  { title: "لوحة القيادة", url: "/", icon: LayoutDashboard },
  { title: "نقطة البيع", url: "/pos", icon: ShoppingCart },
  { title: "المنتجات", url: "/products", icon: Package },
  { title: "المداخيل", url: "/revenue", icon: TrendingUp },
  { title: "قطع الغيار", url: "/spare-parts", icon: Settings },
  { title: "التصليح", url: "/repairs", icon: Wrench },
  { title: "فلاش / ديكوداج", url: "/flash", icon: Zap },
  { title: "المرتجعات", url: "/returns", icon: RotateCcw },
  { title: "الفواتير", url: "/invoices", icon: FileText },
  { title: "المخزون", url: "/stock", icon: Boxes },
  { title: "الإعدادات", url: "/settings", icon: SlidersHorizontal },
];

export function AppSidebar() {
  const location = useLocation();

  return (
    <aside className="w-60 min-h-screen bg-sidebar-bg flex flex-col shrink-0">
      <div className="p-4 pb-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-sidebar-active flex items-center justify-center">
            <Package className="w-5 h-5 text-primary-foreground" />
          </div>
          <div>
            <h1 className="text-sidebar-fg font-semibold text-sm">Phone Shop</h1>
            <p className="text-sidebar-muted text-xs">Management System</p>
          </div>
        </div>
      </div>

      <nav className="flex-1 px-3 space-y-1">
        {NAV_ITEMS.map(item => {
          const isActive = item.url === "/" 
            ? location.pathname === "/" 
            : location.pathname.startsWith(item.url);
          
          return (
            <NavLink
              key={item.url}
              to={item.url}
              end={item.url === "/"}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors duration-150 ${
                isActive 
                  ? "bg-sidebar-active text-primary-foreground font-medium" 
                  : "text-sidebar-fg/80 hover:bg-sidebar-hover"
              }`}
              activeClassName=""
            >
              <item.icon className="w-4 h-4 shrink-0" />
              <span>{item.title}</span>
            </NavLink>
          );
        })}
      </nav>
    </aside>
  );
}
