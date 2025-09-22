"use client";

import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/app/(shared)/components/ui/breadcrumb";
import { ThemeToggle } from "@/app/(shared)/components/ui/theme-toggle";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const pathname = usePathname();

  const breadcrumbMap: Record<string, { label: string; href: string }> = {
    dashboard: { label: "Dashboard", href: "/dashboard" },
    budget: { label: "Orçamento", href: "/dashboard/budget" },
  };

  const breadcrumb = pathname
    .split("/")
    .slice(1)
    .map(
      (item) =>
        breadcrumbMap[item] || {
          label: item,
          href: `/dashboard/${item}`,
        }
    );

  return (
    <div className="flex flex-row p-6 w-full h-20 items-center justify-between border-b">
      <Breadcrumb>
        <BreadcrumbList>
          {breadcrumb.slice(0, -1).map((item) => (
            <>
              <BreadcrumbItem>
                <BreadcrumbLink className="text-base" href={item.href}>
                  {item.label}
                </BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
            </>
          ))}
          {breadcrumb.length >= 1 && (
            <>
              <BreadcrumbItem>
                <BreadcrumbPage className="text-base">
                  {breadcrumb[breadcrumb.length - 1].label}
                </BreadcrumbPage>
              </BreadcrumbItem>
            </>
          )}
        </BreadcrumbList>
      </Breadcrumb>
      <ThemeToggle />
    </div>
  );
}
