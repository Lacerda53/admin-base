import React, { ReactNode } from "react";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "../tooltip";

type CustomTooltipProps = {
  children: ReactNode;
  content: ReactNode;
};

export const CustomTooltip: React.FC<CustomTooltipProps> = ({
  children,
  content,
}) => {
  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          <span className="max-w-sm truncate font-medium">{children}</span>
        </TooltipTrigger>
        <TooltipContent>
          <p className="whitespace-pre-line">{content}</p>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
};
