// @ts-nocheck
"use client";
import * as React from "react";
import { cn } from "@/lib/utils";
import { FieldValues, useFormContext } from "react-hook-form";
import { InputProps } from "./types";
import { ErrorText } from "@/components/Forms/ErrorText";
import { Label } from "@/components/ui/label";
import { NumberFormatBase, NumberFormatBaseProps } from "react-number-format";

const InputCurrency = React.forwardRef<
  NumberFormatBaseProps,
  InputProps<FieldValues>
>(({ className, name = "", label, defaultValue, ...props }, ref) => {
  const form = useFormContext();
  const state = form?.formState;
  const error = state?.errors[name];

  function currencyFormatter(value: string) {
    if (!Number(value)) return "";

    const amount = new Intl.NumberFormat("pt-BR", {
      style: "currency",
      currency: "BRL",
    }).format(Number(value) / 100);

    return `${amount}`;
  }

  return (
    <>
      {label && (
        <Label htmlFor={name} className={error && "text-destructive"}>
          {label}
        </Label>
      )}
      <NumberFormatBase
        autoComplete="none"
        className={cn(
          "flex h-10 w-full rounded-md border border-input bg-white px-3 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50",
          className
        )}
        name={name}
        id={name}
        getInputRef={ref}
        format={currencyFormatter}
        {...props}
      />
      {error?.message && <ErrorText>{error.message as string}</ErrorText>}
    </>
  );
});
InputCurrency.displayName = "InputCurrency";

export { InputCurrency };
