import { DetailedHTMLProps, InputHTMLAttributes } from "react";
import { FieldName, FieldValues } from "react-hook-form";

export type InputProps<T extends FieldValues> = DetailedHTMLProps<
  InputHTMLAttributes<HTMLInputElement>,
  HTMLInputElement
> & {
  name?: FieldName<T>;
  label?: string;
  width?: string | number;
};
