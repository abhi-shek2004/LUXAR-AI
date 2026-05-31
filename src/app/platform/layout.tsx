import React from "react";
import { Sidebar } from "@/components/platform/Sidebar";
import { TopBar } from "@/components/platform/TopBar";

export default function PlatformLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-void">
      <Sidebar />
      <TopBar />
      <main className="ml-[260px] mt-16 min-h-[calc(100vh-64px)]">
        {children}
      </main>
    </div>
  );
}
