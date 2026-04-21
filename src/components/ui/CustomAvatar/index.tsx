import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { FunctionComponent, useCallback } from "react";
import { CustomAvatarProps } from "./types";
import { cn } from "@/lib/utils";

export const CustomAvatar: FunctionComponent<CustomAvatarProps> = ({
  name,
  src,
  className,
}) => {
  const getInitialsFromName = useCallback((world?: string) => {
    if (!world) return "";

    const names = world.split(" ").filter((name) => name);
    return names.map((name) => name[0].toUpperCase()).join("");
  }, []);

  return (
    <Avatar className={cn("h-8 w-8 border border-white", className)}>
      <AvatarImage src={src} alt={name} />
      <AvatarFallback>{getInitialsFromName(name)}</AvatarFallback>
    </Avatar>
  );
};
