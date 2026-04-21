"use client";
import { CustomAvatar } from "@/components/ui/CustomAvatar";
import { Logo } from "@/components/ui/Logo";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { useToast } from "@/components/ui/use-toast";
import { cn } from "@/lib/utils";
import { signOut, useSession } from "next-auth/react";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { useCallback, useState } from "react";
import {
  LuBuilding2,
  LuCakeSlice,
  LuClipboardList,
  LuColumns,
  LuDollarSign,
  LuHome,
  LuLayoutGrid,
  LuStamp,
  LuUsers,
} from "react-icons/lu";
import { useMutation } from "react-query";
import { SidebarProps } from "./types";
import { X } from "@phosphor-icons/react";

export function Sidebar() {
  const searchParams = useSearchParams();
  const showDrawer = searchParams?.get("drawer") === "true";
  const pathName = usePathname();
  const { toast } = useToast();
  const { data } = useSession();
  const user = data?.user;

  const blacklist = ["/admin/kds"];

  const handleLogout = useCallback(async () => {
    await signOut({
      redirect: true,
      callbackUrl: "/admin",
    });
  }, []);

  const optionsList = [
    {
      title: "Início",
      slug: "/admin/dashboard",
      icon: <LuHome size="1.2rem" />,
    },
    {
      title: "Atendimento",
      slug: "/admin/kds",
      icon: <LuColumns size="1.2rem" />,
    },
    {
      title: "Categorias",
      slug: "/admin/categories",
      icon: <LuLayoutGrid size="1.2rem" />,
    },
    {
      title: "Produtos",
      slug: "/admin/products",
      icon: <LuCakeSlice size="1.2rem" />,
    },
    {
      title: "Pedidos",
      slug: "/admin/orders",
      icon: <LuClipboardList size="1.2rem" />,
    },
    {
      title: "Fidelidade",
      slug: "/admin/loyalty",
      icon: <LuStamp size="1.2rem" />,
    },
    {
      title: "Clientes",
      slug: "/admin/customers",
      icon: <LuUsers size="1.2rem" />,
    },
    {
      title: "Despesas",
      slug: "/admin/expenses",
      icon: <LuDollarSign size="1.2rem" />,
    },
    {
      title: "Minha empresa",
      slug: "/admin/company",
      icon: <LuBuilding2 size="1.2rem" />,
    },
  ];

  if (blacklist.includes(pathName)) return null;

  return (
    <aside
      className={cn(
        "pb-12 bg-primary/5 h-screen overflow-auto lg:overflow-hidden md:w-1/6 sm:w-1/3 hidden md:block gap-4",
        showDrawer &&
        "block fixed overflow-auto h-screen bg-white w-screen z-50"
      )}
    >
      <div className="space-y-4 py-4">
        <div className="px-3 py-2">
          <div className="flex justify-between items-center flex-wrap gap-2">
            <Logo />
            <div
              className={cn(
                "flex items-center cursor-pointer realtive rounded-full bg-success/30 p-2 justify-center",
              )}
            >
              <Label
                htmlFor="opened"
                className="pr-2 text-slate-800 cursor-pointer"
              >
                Aberto
              </Label>
              <Switch id="opened" checked={true} onCheckedChange={() => { }} />
            </div>
            <Button
              asChild
              variant="ghost"
              className={cn(!showDrawer && "hidden")}
            >
              <Link href="?drawer=false">
                <X size={20} />
              </Link>
            </Button>
          </div>
          <h2 className="mb-2 mt-5 px-4 text-lg font-semibold tracking-tight">
            Área administrativa
          </h2>
          <div className="space-y-1">
            {optionsList.map(({ icon, slug, title }, index) => (
              <Button
                asChild
                key={index}
                variant={pathName.includes(slug) ? "default" : "ghost"}
                className="w-full justify-start"
              >
                <Link href={slug} shallow prefetch={false} className="gap-2">
                  <div>{icon}</div>
                  {title}
                </Link>
              </Button>
            ))}
          </div>
        </div>
      </div>
      <DropdownMenu>
        <DropdownMenuContent>
          <DropdownMenuItem onClick={handleLogout}>Sair</DropdownMenuItem>
        </DropdownMenuContent>
        <DropdownMenuTrigger className="w-full truncate flex items-center px-5 gap-2">
          <CustomAvatar name={user?.name || ""} />
          {user?.name}
        </DropdownMenuTrigger>
      </DropdownMenu>
    </aside>
  );
}
