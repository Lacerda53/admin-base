import { FieldName, FieldValues } from "react-hook-form";
import * as SwitchPrimitives from "@radix-ui/react-switch";

export type CustomSwitchProps<T extends FieldValues> =
  React.ComponentPropsWithoutRef<typeof SwitchPrimitives.Root> & {
    children?: string;
    name?: FieldName<T>;
  };
