import { ReactNode } from "react";
import { BottomTabs } from "@/app/components/BottomTabs";

export default function TabsLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex h-screen flex-col overflow-hidden bg-gradient-to-br from-slate-100 via-white to-slate-100">
      <div className="mx-auto flex w-full flex-1 flex-col overflow-hidden">
        <main className="flex-1 overflow-hidden rounded-3xl border border-white/70 bg-white/80 p-6 shadow-lg shadow-slate-200/70 backdrop-blur">
          {children}
        </main>
      </div>
      <BottomTabs />
    </div>
  );
}

