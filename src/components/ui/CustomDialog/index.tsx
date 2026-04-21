import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { FunctionComponent } from "react";
import { CustomDialogProps } from "./types";
import { Close } from "@radix-ui/react-dialog";
import { Button } from "../button";
import { X } from "@phosphor-icons/react";
import { cn } from "@/lib/utils";

export const CustomDialog: FunctionComponent<CustomDialogProps> = ({
  title = "",
  description,
  children,
  headerClassName = "",
  closeClassName = "",
  contentClassName = "",
  ...rest
}) => {
  return (
    <Dialog {...rest}>
      <DialogContent className={cn("md:max-h-[90vh]", contentClassName)}>
        <DialogHeader
          className={cn(
            "flex flex-row z-20 justify-between items-center",
            headerClassName
          )}
        >
          <div className="flex flex-col">
            <DialogTitle>{title}</DialogTitle>
            {description && (
              <DialogDescription>{description}</DialogDescription>
            )}
          </div>
          <Close
            asChild
            className={cn(
              "rounded-sm ring-offset-white transition-opacity hover:opacity-100 focus:outline-none disabled:pointer-events-none data-[state=open]:bg-zinc-100 data-[state=open]:text-zinc-500 dark:ring-offset-zinc-950 dark:focus:ring-zinc-300 dark:data-[state=open]:bg-zinc-800 dark:data-[state=open]:text-zinc-400",
              closeClassName
            )}
          >
            <div>
              <Button size="icon" variant="ghost">
                <X weight="bold" className="w-4 h-4" />
              </Button>
              <span className="sr-only">Close</span>
            </div>
          </Close>
        </DialogHeader>
        <div className="p-6 pt-0">{children}</div>
      </DialogContent>
    </Dialog>
  );
};
