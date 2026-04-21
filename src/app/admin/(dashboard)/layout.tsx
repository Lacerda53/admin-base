import { ReactNode } from "react";
import { Sidebar } from "../components/Sidebar";
import { getCompanyInfo } from "@/services/companyService";
import { Logo } from "@/components/ui/Logo";
import { Button } from "@/components/ui/button";
import { List } from "@phosphor-icons/react/dist/ssr";
import Link from "next/link";

export default async function LayoutAdmin({
  children,
}: {
  children: ReactNode;
}) {
  const company = await getCompanyInfo();
  return (
    <>
      <div className="w-full flex flex-1">
        <Sidebar company={company as any} />
        <div className="bg-white flex flex-col w-full md:w-1/3 flex-1 min-h-screen">
          <div className="flex justify-between items-center pt-6 px-3 pb-2 md:hidden">
            <Logo />
            <Button asChild variant="ghost">
              <Link href="?drawer=true">
                <List size={24} />
              </Link>
            </Button>
          </div>
          {children}
        </div>
      </div>
    </>
  );
}
