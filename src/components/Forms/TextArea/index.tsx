"use client";
import * as React from "react";
import { cn } from "@/lib/utils";
import { FieldValues, useFormContext } from "react-hook-form";
import { InputProps } from "./types";
import { ErrorText } from "@/components/Forms/ErrorText";
import { Label } from "@/components/ui/label";

const TextArea = React.forwardRef<HTMLTextAreaElement, InputProps<FieldValues>>(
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
        <textarea
          className={cn(
            "flex items-start min-h-[80px] w-full rounded-md border border-zinc-200 bg-white px-3 py-2 text-sm focus-visible:outline-none placeholder:text-zinc-500",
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
TextArea.displayName = "TextArea";

export { TextArea };
