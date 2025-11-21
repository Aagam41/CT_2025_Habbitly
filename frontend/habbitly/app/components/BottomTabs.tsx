"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const TabIcon = ({
  name,
  active,
}: {
  name: "activities" | "calendar" | "analytics" | "ctmapping";
  active: boolean;
}) => {
  const strokeClass = active ? "stroke-white" : "stroke-slate-500";
  const common = {
    className: `h-5 w-5 ${strokeClass}`,
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };
  switch (name) {
    case "calendar":
      return (
        <svg viewBox="0 0 24 24" {...common}>
          <rect x="3" y="5" width="18" height="16" rx="2" />
          <path d="M3 11h18M8 3v4M16 3v4" />
        </svg>
      );
    case "analytics":
      return (
        <svg viewBox="0 0 24 24" {...common}>
          <path d="M4 20h16" />
          <path d="M7 11v5" />
          <path d="M12 7v9" />
          <path d="M17 4v12" />
        </svg>
      );
    case "ctmapping":
        return (
          <svg viewBox="0 0 24 24" {...common}>
            <rect x="3" y="5" width="18" height="16" rx="2" />
            <path d="M3 11h18M8 3v4M16 3v4" />
          </svg>
        );
    default:
      return (
        <svg viewBox="0 0 24 24" {...common}>
          <path d="M5 7h14M5 12h9M5 17h6" />
          <circle cx="17" cy="17" r="2" />
        </svg>
      );
  }
};

const tabs = [
  {
    href: "/activities",
    label: "Activities",
    icon: "activities",
  },
  {
    href: "/calendar",
    label: "Calendar",
    icon: "calendar",
  },
  {
    href: "/ctmapping",
    label: "CT Mapping",
    icon: "ctmapping",
  },
  {
    href: "/analytics",
    label: "Analytics",
    icon: "analytics",
  },
] as const;

export function BottomTabs() {
  const pathname = usePathname();

  return (
    <nav className="border-t border-slate-200 bg-white">
      <div className="mx-auto flex w-full max-w-5xl items-center justify-center gap-4 px-6 py-4 text-sm text-slate-600">
        {tabs.map((tab) => {
          const isActive = pathname === tab.href;
          return (
            <Link
              key={tab.href}
              href={tab.href}
              className={`flex flex-col items-center gap-1 rounded-lg px-3 py-2 transition ${
                isActive
                  ? "bg-slate-900 text-white"
                  : "text-slate-500 hover:bg-slate-100"
              }`}
            >
              <TabIcon name={tab.icon} active={isActive} />
              <span className="text-[0.75rem] font-semibold uppercase tracking-wide">
                {tab.label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}

