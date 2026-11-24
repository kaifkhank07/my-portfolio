"use client";

import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import AdminSidebar from "@/components/Admin/AdminSidebar";
import { Toaster } from "react-hot-toast";
import { Menu } from "lucide-react";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isLoginPage = pathname === "/admin/login";
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  // Auto-close sidebar on route change
  useEffect(() => {
    setIsSidebarOpen(false);
  }, [pathname]);

  return (
    <div className="min-h-screen bg-zinc-50 text-black flex font-sans">
      {!isLoginPage && (
        <AdminSidebar
          isOpen={isSidebarOpen}
          onClose={() => setIsSidebarOpen(false)}
        />
      )}
      <div className={`flex-1 flex flex-col min-w-0 ${!isLoginPage ? "lg:ml-64" : ""}`}>
        {!isLoginPage && (
          <header className="bg-white border-b border-zinc-200 px-4 sm:px-8 py-4 sm:py-6 sticky top-0 z-20 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setIsSidebarOpen(true)}
                className="p-2 -ml-1 text-zinc-600 hover:text-black hover:bg-zinc-100 rounded-lg lg:hidden transition-colors"
                aria-label="Open Sidebar Menu"
              >
                <Menu size={22} />
              </button>
              <h1 className="text-xl sm:text-2xl font-bold capitalize">
                {pathname.split("/").pop() || "Dashboard"}
              </h1>
            </div>
          </header>
        )}
        <main className={`flex-1 min-w-0 ${!isLoginPage ? "p-4 sm:p-8" : ""}`}>
          {children}
        </main>
      </div>
      <Toaster position="top-right" />
    </div>
  );
}
