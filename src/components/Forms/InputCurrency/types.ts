import { DetailedHTMLProps, InputHTMLAttributes } from "react";
import { FieldName, FieldValues } from "react-hook-form";
import { NumberFormatBaseProps } from "react-number-format";

export type InputProps<T extends FieldValues> = DetailedHTMLProps<
  InputHTMLAttributes<NumberFormatBaseProps>,
  NumberFormatBaseProps
> & {
  name?: FieldName<T>;
  label?: string;
  width?: string | number;
};
