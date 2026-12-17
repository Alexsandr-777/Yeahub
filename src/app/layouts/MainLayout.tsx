import { Header } from "@/widgets/header";
import { Outlet } from "react-router";
import { Sidebar } from "@/widgets/sidebar";
import { ScrollRestoration } from "react-router";

export default function MainLayout() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <div className="flex flex-1">
        <Sidebar />
        <div className="flex flex-col flex-1 min-w-0">
          <Header />
          <main className="flex-1 flex flex-col">
            <Outlet />
          </main>
        </div>
      </div>
      <ScrollRestoration />
    </div>
  );
}
