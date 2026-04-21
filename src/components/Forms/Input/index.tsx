"use client";
import * as React from "react";
import { cn } from "@/lib/utils";
import { FieldValues, useFormContext } from "react-hook-form";
import { InputProps } from "./types";
import { ErrorText } from "@/components/Forms/ErrorText";
import { Label } from "@/components/ui/label";

const Input = React.forwardRef<HTMLInputElement, InputProps<FieldValues>>(
  ({ className, name = "", label, ...props }, ref) => {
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
        <input
          autoComplete="none"
          className={cn(
            "flex h-10 w-full rounded-md border border-input bg-white px-3 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 ",
            className
          )}
          name={name}
          id={name}
          ref={ref}
          {...props}
        />
        {error?.message && <ErrorText>{error.message as string}</ErrorText>}
      </>
    );
  }
);
Input.displayName = "Input";

export { Input };
