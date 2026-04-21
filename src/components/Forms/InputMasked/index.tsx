"use client";
import * as React from "react";
import { cn } from "@/lib/utils";
import { FieldValues, useFormContext } from "react-hook-form";
import { InputProps } from "./types";
import { ErrorText } from "@/components/Forms/ErrorText";
import { Label } from "@/components/ui/label";
import InputMask from "@mona-health/react-input-mask";

export const InputMasked = React.forwardRef<
  typeof InputMask,
  InputProps<FieldValues>
>(({ className, name = "", label, mask, ...props }, ref) => {
  const form = useFormContext();
  const state = form?.formState;
  const error = state?.errors[name];

  return (
    <>
      {label && (
        <Label htmlFor={name} className={error && "text-destructive"}>
          {label}
        </Label>
      )}
      <InputMask
        autoComplete="none"
        className={cn(
          "flex h-10 w-full rounded-md border border-input bg-white px-3 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50",
          className
        )}
        mask={mask}
        name={name}
        id={name}
        ref={ref}
        {...props}
      />
      {error?.message && <ErrorText>{error.message as string}</ErrorText>}
    </>
  );
});
InputMasked.displayName = "InputMasked";
