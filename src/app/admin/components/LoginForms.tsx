"use client";
import * as React from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/Forms/Input";
import { FormProvider, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { LoginDTO, loginSchema } from "@/schemas/loginSchema";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useToast } from "@/components/ui/use-toast";

interface LoginFormsProps extends React.HTMLAttributes<HTMLDivElement> {}

export function LoginForms({ className, ...props }: LoginFormsProps) {
  const router = useRouter();
  const { toast } = useToast();
  const [isLoading, setIsLoading] = React.useState(false);

  const form = useForm<LoginDTO>({
    resolver: zodResolver(loginSchema),
  });
  const { register, handleSubmit } = form;

  async function onSubmit(data: LoginDTO) {
    try {
      setIsLoading(true);
      const response = await signIn("credentials", {
        redirect: false,
        email: data.email,
        password: data.password,
        callbackUrl: `${window.location.origin}/admin/dashboard`,
      });
      if (response?.url) router.replace(response.url);
      if (response?.error) throw new Error(response.error);
    } catch (error) {
      toast({
        title: "Ops...",
        description: "Email ou senha inválidos",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className={cn("grid gap-6", className)} {...props}>
      <FormProvider {...form}>
        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="grid gap-4">
            <div className="grid gap-2">
              <Input
                id="email"
                label="Email"
                placeholder="name@example.com"
                type="email"
                autoCapitalize="none"
                autoComplete="email"
                autoCorrect="off"
                {...register("email")}
              />
            </div>
            <div className="grid gap-2">
              <Input
                id="password"
                label="Senha"
                placeholder="**********"
                type="password"
                {...register("password")}
              />
            </div>
            <Button loading={isLoading} disabled={isLoading}>
              Entrar
            </Button>
          </div>
        </form>
      </FormProvider>
    </div>
  );
}
