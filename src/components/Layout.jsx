import { Outlet } from "react-router-dom";
import AppHeader from "./AppHeader";

export default function Layout() {
  return (
    <div className="min-h-screen bg-background font-body">
      <AppHeader />
      <main className="max-w-5xl mx-auto px-4 sm:px-6 py-8">
        <Outlet />
      </main>
    </div>
  );
}