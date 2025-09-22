"use client"

import { Button } from "@/app/(shared)/components/ui/button";
import { FaChartPie } from "react-icons/fa6";
import Logo from "./logo";
import { useRouter } from "next/navigation";

export default function Sidebar() {
  const router = useRouter();

  return (
    <aside className="w-72 h-full border-r">
      <div className="flex flex-row items-center justify-start border-b h-20 gap-4 px-4">
        <Logo />
        <h1 className="text-2xl font-bold">FinanceUI</h1>
      </div>
      <div className="flex flex-col items-start w-full h-full gap-3 p-4">
        <p className="uppercase text-sm text-muted-foreground font-bold px-4">
          Visão Geral
        </p>
        <Button
          className="w-full justify-start items-center gap-3"
          variant="ghost"
          onClick={() => {
            router.push("/dashboard/budget");
          }}
        >
          <FaChartPie />
          Orçamento
        </Button>
      </div>
    </aside>
  );
}
