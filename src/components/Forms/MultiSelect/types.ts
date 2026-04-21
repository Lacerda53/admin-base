import { CommandItem } from "cmdk";
import { DetailedHTMLProps, InputHTMLAttributes } from "react";
import { FieldName, FieldValues } from "react-hook-form";

export type InputProps<T extends FieldValues> = DetailedHTMLProps<
  InputHTMLAttributes<HTMLElement>,
  HTMLElement
> &
  MultiSelectProps & {
    name?: FieldName<T>;
    label?: string;
    width?: string | number;
  };

export type OptionType = {
  label: string;
  value: string;
};

export interface MultiSelectProps {
  options: OptionType[];
  selected?: string[];
  onChange?: React.Dispatch<React.SetStateAction<string[]>>;
  className?: string;
}
