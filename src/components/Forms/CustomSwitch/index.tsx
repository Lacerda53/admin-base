"use client";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { forwardRef } from "react";
import { CustomSwitchProps } from "./types";
import { FieldValues, useFormContext } from "react-hook-form";
import { ErrorText } from "../ErrorText";
import * as SwitchPrimitives from "@radix-ui/react-switch";

export const CustomSwitch = forwardRef<
  React.ElementRef<typeof SwitchPrimitives.Root>,
  CustomSwitchProps<FieldValues>
>(({ children, name = "", id = "switch", ...rest }, ref) => {
  const form = useFormContext();
  const state = form?.formState;
  const error = state?.errors[name];

  return (
    <div className="flex items-center space-x-2">
      <Switch id={id} name={name} ref={ref} {...rest} />
      <Label htmlFor={id} className="cursor-pointer">
        {children}
      </Label>
      {error?.message && <ErrorText>{error.message as string}</ErrorText>}
    </div>
  );
});

CustomSwitch.displayName = "CustomSwitch";
