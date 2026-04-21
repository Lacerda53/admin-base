import { getServerSession } from "next-auth";
import { LoginForms } from "./components/LoginForms";
import { redirect } from "next/navigation";

export default async function Admin() {
  const session = await getServerSession();

  if (session) {
    redirect("/admin/dashboard");
  }

  return (
    <>
      <div className="container relative h-screen flex-col items-center justify-center grid lg:max-w-none lg:grid-cols-2 lg:px-0">
        <div className="relative hidden h-full flex-col bg-muted p-10 text-white dark:border-r lg:flex">
          <div className="absolute inset-0 bg-zinc-900" />
          <div className="relative z-20 flex items-center text-lg font-medium">
            Admin
          </div>
          <div className="absolute bottom-5 z-20 mt-auto">
            <blockquote>
              <footer className="text-sm text-zinc-400">
                Desenvolvido por <span className="text-white">GalSofit</span>
              </footer>
            </blockquote>
          </div>
        </div>
        <div className="p-8">
          <div className="mx-auto flex w-full flex-col justify-center space-y-6 sm:w-[350px]">
            <div className="flex flex-col space-y-2 text-center">
              <h1 className="text-2xl font-semibold tracking-tight">Admin</h1>
              <p className="text-sm text-muted-foreground">
                Entre com seu email e senha de administrador
              </p>
            </div>
            <LoginForms />
          </div>
        </div>
      </div>
    </>
  );
}
