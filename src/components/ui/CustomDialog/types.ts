import { Dialog } from "@/components/ui/dialog";
import { ComponentProps, ReactNode } from "react";

export type CustomDialogProps = ComponentProps<typeof Dialog> & {
  title?: string;
  description?: string;
  headerClassName?: string;
  closeClassName?: string;
  contentClassName?: string;
  children: ReactNode;
};
