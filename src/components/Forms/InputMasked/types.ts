import { DetailedHTMLProps, InputHTMLAttributes } from "react";
import { FieldName, FieldValues } from "react-hook-form";
import ReactInputMask, { Props } from "react-input-mask";

export type InputProps<T extends FieldValues> = DetailedHTMLProps<
  InputHTMLAttributes<ReactInputMask>,
  ReactInputMask
> &
  Props & {
    name?: FieldName<T>;
    label?: string;
    width?: string | number;
  };
