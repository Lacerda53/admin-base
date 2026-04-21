import { DetailedHTMLProps, TextareaHTMLAttributes } from "react";
import { FieldName, FieldValues } from "react-hook-form";

export type InputProps<T extends FieldValues> = DetailedHTMLProps<
  TextareaHTMLAttributes<HTMLTextAreaElement>,
  HTMLTextAreaElement
> & {
  name?: FieldName<T>;
  label?: string;
  width?: string | number;
};
