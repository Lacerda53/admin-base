import React, { FunctionComponent } from "react";
import { ErrorTextProps } from "./types";
import { MdErrorOutline } from "react-icons/md";

export const ErrorText: FunctionComponent<ErrorTextProps> = ({ children }) => {
  return (
    <div className="flex gap-1 items-center">
      <MdErrorOutline className="text-destructive" />
      <span className="text-destructive text-sm">{children}</span>
    </div>
  );
};
