import { Outlet } from "react-router-dom";
import { AppSidebar } from "./AppSidebar";

export function AppLayout() {
  return (
    <div className="flex min-h-screen w-full" dir="rtl">
      <AppSidebar />
      <main className="flex-1 p-6 lg:p-8 max-w-[1440px] overflow-auto">
        <Outlet />
      </main>
    </div>
  );
}
