"use client";
import * as React from "react";
import { FieldValues, useFormContext } from "react-hook-form";
import { InputProps } from "./types";
import { ErrorText } from "@/components/Forms/ErrorText";
import { Label } from "@/components/ui/label";
import Image from "next/image";

const InputFile = React.forwardRef<HTMLInputElement, InputProps<FieldValues>>(
  ({ className, name = "", label, ...props }, ref) => {
    const form = useFormContext();
    const state = form?.formState;
    const error = state?.errors[name];
    const url = form.watch(name) || [];
    const [file]: [File] = url;

    const urlPreview = file instanceof File ? URL.createObjectURL(file) : url;

    return (
      <>
        {label && (
          <Label htmlFor={name} className={error && "text-destructive"}>
            {label}
          </Label>
        )}
        <div>
          {file && (
            <div className="w-40 h-40 relative mx-auto border rounded-md mb-4">
              <Image
                src={urlPreview}
                fill
                alt="preview"
                className="object-cover rounded-md"
              />
            </div>
          )}
          <input
            type="file"
            className="flex py-4 w-full cursor-pointer rounded-md border-2 border-gray-300 border-dashed bg-background px-3 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
            name={name}
            id={name}
            ref={ref}
            accept="image/*"
            {...props}
          />
        </div>
        {error?.message && <ErrorText>{error.message as string}</ErrorText>}
      </>
    );
  }
);
InputFile.displayName = "InputFile";

export { InputFile };
